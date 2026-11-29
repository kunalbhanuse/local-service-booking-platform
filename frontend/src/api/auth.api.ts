import { api } from "./axios";
import type { ProviderSummary, User } from "@/types";

export const authApi = {
  login: (body: { email: string; password: string }) =>
    api.post("/auth/login", body).then((r) => r.data.data as { access_token: string; user: User }),
  signup: (body: { name: string; email: string; password: string }) =>
    api.post("/auth/signup", body).then((r) => r.data),
  profile: () =>
    api
      .get("/auth/profile")
      .then((r) => r.data.data as { user: User; provider: ProviderSummary | null }),
  logout: () => api.post("/auth/logout"),
  forgotPassword: (email: string) => api.post("/auth/forgetPassword", { email }),
  resetPassword: (body: { token: string; password: string }) =>
    api.post("/auth/resetPassword", body),
};
