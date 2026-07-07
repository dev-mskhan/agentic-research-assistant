import User from "./auth.model.js";
import type { SignUpInput } from "./auth.schema.js";

const AuthRepository = {
  create: async (userData: SignUpInput) => {
    return await User.create(userData);
  },
  findByEmail: async (email: string) => {
    return await User.findOne({ email });
  },
  findById: async (id: string) => {
    return await User.findById(id);
  },
  update: async (id: string, userData: SignUpInput) => {
    return await User.findByIdAndUpdate(id, userData, { new: true });
  },
  delete: async (id: string) => {
    return await User.findByIdAndDelete(id);
  },
};

export default AuthRepository;
