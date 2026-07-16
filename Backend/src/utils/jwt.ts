import jwt from "jsonwebtoken"

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || "default_access_secret_key_123";
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "default_refresh_secret_key_456";

export const generateAccessToken = (userId: string): string => {
    return jwt.sign(
        { id: userId },
        ACCESS_SECRET,
        { expiresIn: '15m' }
    )
}

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign(
    { id: userId },
    REFRESH_SECRET,
    { expiresIn: "7d" }
  );
};


export const verifyAccessToken = (token: string) => {
  try {
    return jwt.verify(token, ACCESS_SECRET) as { id: string };
  } catch (error) {
    return null;
  }
};

export const verifyRefreshToken = (token: string) => {
  try {
    return jwt.verify(token, REFRESH_SECRET) as { id: string };
  } catch (error) {
    return null;
  }
};


