import api from "@/shared/api/axios";

import type { LoginFormData } from "../schemas/loginSchema";

export async function loginApi(data: LoginFormData) {
  const response = await api.post("/auth/login", data);

  return response.data;
}
