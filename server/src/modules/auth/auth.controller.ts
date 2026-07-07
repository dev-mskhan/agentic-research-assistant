import { email } from "zod";
import { AuthService } from "./auth.service.js";
import type { Request, Response } from "express";
import { setAuthCookies } from "./auth.service.js";

export const AuthController = {
  signUp: async (req: Request, res: Response) => {
    const user = await AuthService.signUp(req.body);
    setAuthCookies(res, user);
    return res.json({ user });
  },
  login: async (req: Request, res: Response) => {
    const user = await AuthService.login(req.body);
    setAuthCookies(res, user);
    return res.json({ user });
  },
  getCurrentUser: async (req: Request, res: Response) => {
    const user = (req as any).user ?? null;
    res.json({ user });
  },
};
