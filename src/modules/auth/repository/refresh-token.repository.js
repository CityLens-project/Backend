import RefreshToken from "../model/refresh-token.model.js";

export async function createRefreshToken(data, session = null) {
  const options = session ? { session } : {};

  const [token] = await RefreshToken.create([data], options);

  return token;
}

export async function findTokenByHash(tokenHash) {
  return RefreshToken.findOne({
    tokenHash,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  }).populate("user");
}

export async function revokeRefreshToken(tokenHash, session = null) {
  return RefreshToken.findOneAndUpdate(
    {
      tokenHash,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    },
    {
      revokedAt: new Date(),
    },
    {
      new: true,
      ...(session && { session }),
    },
  );
}

export async function revokeAllForUser(userId) {
  return RefreshToken.updateMany(
    {
      user: userId,
      revokedAt: null,
    },
    {
      revokedAt: new Date(),
    },
  );
}
