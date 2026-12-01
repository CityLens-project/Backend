import RefreshToken from "../model/refreshToken.model.js";

export async function createRefreshToken(data) {
  return await RefreshToken.create(data);
}

export async function findTokenByHash(tokenHash) {
  return await RefreshToken.findOne({ tokenHash });
}
