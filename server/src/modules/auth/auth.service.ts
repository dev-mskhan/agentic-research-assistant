import bcrypt from "bcryptjs";
import { ApiError } from "../../shared/utils/ApiError.js";
import AuthRepository from "./auth.repository.js";
import type { SignUpInput } from "./auth.schema.js";
import jwt from "jsonwebtoken";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  signed: true,
};
export const setAuthCookies = (res: any, user: any) => {
  const accessToken = jwt.sign(
    { _id: user._id, name: user.name, email: user.email },
    process.env.JWT_ACCESS_SECRET as string,
    {
      expiresIn: "30m",
    },
  );
  const refreshToken = jwt.sign(
    { _id: user._id, name: user.name, email: user.email },
    process.env.JWT_REFRESH_SECRET as string,
    {
      expiresIn: "7d",
    },
  );
  (res as any).cookie("accessToken", accessToken, {
    ...cookieOptions,
    maxAge: 1000 * 60 * 30,
  });
  (res as any).cookie("refreshToken", refreshToken, {
    ...cookieOptions,
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });
  return { accessToken, refreshToken };
};
export const AuthService = {
  signUp: async (userData: SignUpInput) => {
    const existingUser = await AuthRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new ApiError(400, "User already exists");
    }
    const user = await AuthRepository.create(userData);

    return { user };
  },
  login: async (userData: any) => {
    const user = await AuthRepository.findByEmail(userData.email);
    if (!user) {
      throw new ApiError(404, "User not found");
    }
    const isPasswordValid = await bcrypt.compare(
      userData.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid password");
    }
    return { user };
  },
  getCurrentUser: async (req: any) => {
    const user = await AuthRepository.findById(req.user.id);
    return user;
  },
};
