import * as authService from "../service/auth.service.js";
import { validateBody } from "../../../lib/validation/validation.js";
import {
  signupDTO,
  verifyAccountDTO,
  loginDTO,
  sendOtpDTO,
  resetPasswordDTO,
  verifyOtpDTO,
} from "../dto/auth.dto.js";

// ============================ Signup ============================

export async function signup(req, res, next) {
  try {
    const data = validateBody(signupDTO, req.body);

    await authService.signup(data);
    return res.json({
      message: "Verification email sent. Check your email to complete signup.",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}

// ============================ Verify Account ============================

export async function verifyAccount(req, res, next) {
  try {
    const data = validateBody(verifyAccountDTO, req.body);
    const { email, code } = data;

    await authService.verifyAccount(email, code);
    return res.json({
      message: "User verified successfully",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}

// ============================ Login ============================

export async function login(req, res, next) {
  try {
    const data = validateBody(loginDTO, req.body);
    const { email, password } = data;

    const { user, accessToken, refreshToken } = await authService.login(
      email,
      password,
    );

    res.cookie("access_token", accessToken, {
      maxAge: 3600,
      sameSite: "strict",
      httpOnly: true,
    });

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/api/auth",
    });

    return res.json({
      message: "Logged in successfully",
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
}

// ============================ Send OTP ============================

export async function sendOTP(req, res, next) {
  try {
    const data = validateBody(sendOtpDTO, req.body);

    await authService.sendOTP(data.email);

    return res.json({
      message: "OTP sent successfully, check your email",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}

// ============================ Verify OTP ============================

export async function verifyOTP(req, res, next) {
  try {
    const data = validateBody(verifyOtpDTO, req.body);
    await authService.verifyOTP(data.email, data.code);

    return res.json({
      message: "OTP verified successfully",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}

// ============================ Reset Password ============================

export async function resetPassword(req, res, next) {
  try {
    const data = validateBody(resetPasswordDTO, req.body);

    const { email, newPassword, code } = data;
    await authService.resetPassword(email, newPassword, code);

    return res.json({
      message: "Password reset successfully",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}

// ============================ Logout ============================

export async function logout(req, res, next) {
  try {
    await authService.logout(req.cookies?.refreshToken);

    res.clearCookie("access_token");
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/auth",
    });
    return res.json({
      message: "Logged out successfully",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}

// ============================ Refresh Token ============================

export async function refreshToken(req, res, next) {
  try {
    const currRefreshToken = req.cookie?.refresh_token;
    console.log(currRefreshToken);

    const { accessToken, refreshToken } =
      await authService.refreshAccessToken(currRefreshToken);

    res.cookie("access_token", accessToken, { maxAge: 3600, httpOnly: true });
    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/api/auth",
    });

    return res.json({
      message: "Token refreshed successfully",
      success: true,
    });
  } catch (err) {
    res.clearCookie("refresh_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/auth",
    });
    next(err);
  }
}

// export async function loginWithGoogle(req, res, next) {
//   try {
//     // const data = validateBody(loginWithGoogleDTO, req.body);

//     const token = await authService.loginWithGoogle(req.body.credential);
//     res.cookie("access_token", token, { httpOnly: true, maxAge: 3600 });

//     return res.json({
//       message: "User login successfully",
//       success: true,
//     });
//   } catch (err) {
//     next(err);
//   }
// }
