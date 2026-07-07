import type { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";

interface DecodedUser {
  _id: string;
  [key: string]: any;
}

const ACCESS_TOKEN_SECRET = process.env.JWT_ACCESS_SECRET as string;
const REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET as string;

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  signed: true,
  sameSite: "strict" as const,
};

const generateNewAccessToken = (payload: DecodedUser) =>
  jwt.sign({ _id: payload._id }, ACCESS_TOKEN_SECRET, { expiresIn: "1d" });

const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.signedCookies?.accessToken;
  console.log(token);
  if (!token) {
    throw new ApiError(401, "Unauthorized");
  }

  try {
    const decodedToken = jwt.verify(token, ACCESS_TOKEN_SECRET) as DecodedUser;
    (req as any).user = decodedToken;
    next();
  } catch {
    throw new ApiError(401, "Invalid or expired token");
  }
};

const optionalAuthMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const accessToken = req.signedCookies?.accessToken;
  const refreshToken = req.signedCookies?.refreshToken;

  if (accessToken) {
    try {
      (req as any).user = jwt.verify(accessToken, ACCESS_TOKEN_SECRET);
      return next();
    } catch {}
  }

  if (refreshToken) {
    try {
      const decodedRefresh = jwt.verify(
        refreshToken,
        REFRESH_TOKEN_SECRET,
      ) as DecodedUser;
      const newAccessToken = generateNewAccessToken(decodedRefresh);
      res.cookie("accessToken", newAccessToken, cookieOptions);
      (req as any).user = decodedRefresh;
    } catch {}
  }

  next();
};

export { authMiddleware, optionalAuthMiddleware };
