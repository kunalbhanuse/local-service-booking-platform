import { api } from "./axios";
import type { ApplyInput, Provider } from "@/types";

export const providerApi = {
  me: () => api.get("/provider/me").then((r) => r.data.data as Provider | null),
  apply: (body: ApplyInput) =>
    api.post("/provider/apply", body).then((r) => r.data.provider as Provider),
  setAvailability: (isAvailable: boolean) =>
    api.patch("/provider/availability", { isAvailable }).then((r) => r.data.data as Provider),
};
