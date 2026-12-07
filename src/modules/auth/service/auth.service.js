import * as authRepository from "../repository/auth.repository.js";
import * as userRepository from "../../user/repository/user.repository.js";
import * as refreshTokenRepository from "../repository/refresh-token.repository.js";
import { cacheProvider } from "../../../lib/cache/init.js";
import { sendMailProvider } from "../../../lib/email/init.js";
import {
  userNotExist,
  userAlreadyExist,
  userAlreadyVerified,
  userNotVerified,
} from "../../user/errors.js";
import {
  otpExpired,
  invalidCode,
  invalidEmailOrPassword,
  requiredRefreshToken,
  expiredRefreshToken,
  usedRefreshToken,
} from "../errors.js";
import { generateOtp } from "../utils/otp.js";
import { hash, compareHash, hashRefreshToken } from "../utils/hash.js";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";
import mongoose from "mongoose";
// import { verifyGoogleToken } from "../../../lib/utils/google-auth.js";

// ============================ Create sign up service ============================

export async function signup(userData) {
  const userExist = await authRepository.checkUserExistByEmail(userData.email);
  if (userExist?.isVerified) throw userAlreadyExist;

  let user = userExist;
  if (!user) {
    userData.password = await hash(userData.password);
    user = await authRepository.createUser(userData);
  }

  const otp = await generateOtp();
  const hashedOtp = await hash(otp);

  const key = `otp:${userData.email}`;
  await cacheProvider.set(key, hashedOtp, 900);

  // send email
  console.log("send mail");
  await sendMailProvider.sendEmail(
    userData.email,
    "Verification Code",
    `<p>Your verification code is <b>${otp}</b></p>`,
  );

  return user;
}

// ============================ Create verify account service ============================

export async function verifyAccount(email, code) {
  const userExist = await authRepository.checkUserExistByEmail(email);
  if (!userExist) throw userNotExist;

  if (userExist.isVerified) throw userAlreadyVerified;

  const hashedOtp = await cacheProvider.get(`otp:${email}`);
  if (!hashedOtp) throw otpExpired;

  const match = await compareHash(code, hashedOtp);
  if (!match) throw invalidCode;

  await cacheProvider.del(`otp:${email}`);
  return await userRepository.updateUserByEmail(email, { isVerified: true });
}

// ============================ Create login service ============================

export async function login(email, password) {
  const userExist = await authRepository.checkUserExistByEmail(email);
  if (!userExist) throw userNotExist;

  if (!userExist.isVerified) throw userNotVerified;

  const match = await compareHash(password, userExist.password);
  if (!match) throw invalidEmailOrPassword;

  const accessToken = await generateAccessToken({
    id: userExist._id,
    firstName: userExist.firstName,
    lastName: userExist.lastName,
    email: userExist.email,
    role: userExist.role,
  });

  const refreshToken = generateRefreshToken();
  await refreshTokenRepository.createRefreshToken({
    user: userExist._id,
    tokenHash: hashRefreshToken(refreshToken),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
  });

  return {
    user: {
      id: userExist._id,
      firstName: userExist.firstName,
      lastName: userExist.lastName,
      email: userExist.email,
      role: userExist.role,
    },
    accessToken,
    refreshToken,
  };
}

// ============================ Create send otp function (for FORGET PASSWORD SERVICE) ============================

export async function sendOTP(email) {
  const userExist = await authRepository.checkUserExistByEmail(email);
  if (!userExist) throw userNotExist;

  const otp = await generateOtp();
  const hashedOtp = await hash(otp);

  await cacheProvider.set(`otp:${email}`, hashedOtp, 900);

  // send email
  await sendMailProvider.sendEmail(
    email,
    "Verification Code",
    `<p>Your verification code is <b>${otp}</b></p>`,
  );
}

// ============================ Verify otp code function (for FORGET PASSWORD SERVICE) ============================

export async function verifyOTP(email, code) {
  const hashedOtp = await cacheProvider.get(`otp:${email}`);
  if (!hashedOtp) throw otpExpired;

  const match = await compareHash(code, hashedOtp);
  if (!match) throw invalidCode;

  await cacheProvider.del(`otp:${email}`);

  return match;
}

// ============================ Create reset password function (for FORGET PASSWORD SERVICE) ============================

export async function resetPassword(email, newPassword, code) {
  const hashedOtp = await cacheProvider.get(`otp:${email}`);
  if (!hashedOtp) throw otpExpired;

  const match = await compareHash(code, hashedOtp);
  if (!match) throw invalidCode;

  await cacheProvider.del(`otp:${email}`);

  const hashedPassword = await hash(newPassword);
  await userRepository.updateUserByEmail(email, { password: hashedPassword });
}

// ============================ Logout ============================

export async function logout(refreshToken) {
  if (!refreshToken) return;

  const tokenHash = hashRefreshToken(refreshToken);
  await refreshTokenRepository.revokeRefreshToken(tokenHash);
}

// ============================ refreshAccessToken Service ============================

export async function refreshAccessToken(token) {
  // check if token exists
  if (!token) throw requiredRefreshToken;
  const tokenHash = hashRefreshToken(token);

  // check token in DB
  const tokenExist = refreshTokenRepository.findTokenByHash(tokenHash);
  if (!tokenExist || !tokenExist.user) throw expiredRefreshToken;

  // start new session
  const session = mongoose.startSession();

  let newRefreshToken;
  let newAccessToken;

  try {
    // start transaction
    (await session).withTransaction(async () => {
      // revoking or canceling the old refresh token
      const revoked = refreshTokenRepository.revokeRefreshToken(
        tokenHash,
        session,
      );

      if (!revoked) throw usedRefreshToken;

      // generate new tokens
      newRefreshToken = generateRefreshToken();
      newAccessToken = generateAccessToken({
        id: tokenExist.user._id,
        email: tokenExist.user.email,
        name: tokenExist.user.name,
        role: tokenExist.user.role,
      });
    });

    // store the new refresh token in DB
    await refreshTokenRepository.createRefreshToken(
      {
        user: tokenExist.user._id,
        tokenHash: hashRefreshToken(newRefreshToken),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
      session,
    );
  } finally {
    // close the session
    (await session).endSession();
  }

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
}

// export async function loginWithGoogle(idToken) {
//   const payload = await verifyGoogleToken(idToken);

//   const user = await authRepository.checkUserExistByEmail(payload.email);
//   if (user) {
//     return await generateAccessToken({
//       id: payload._id,
//       email: payload.email,
//       name: payload.name,
//     });
//   }
//   const createdUser = await authRepository.createUser({
//     name: payload.name,
//     email: payload.email,
//     provider: "google",
//     isVerified: true,
//   });

//   return await generateAccessToken({
//     id: createdUser._id,
//     email: createdUser.email,
//     name: createdUser.name,
//   });
// }
