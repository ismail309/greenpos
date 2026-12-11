import { loginApi } from "../api/authApi";

import type { LoginFormData } from "../schemas/loginSchema";

export async function login(data: LoginFormData) {
  return await loginApi(data);
}
