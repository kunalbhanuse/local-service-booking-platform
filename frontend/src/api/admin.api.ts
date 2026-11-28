import { api } from "./axios";
import type { AdminStats, ApprovalStatus, Provider } from "@/types";

export const adminApi = {
  stats: () => api.get("/admin/stats").then((r) => r.data.data as AdminStats),
  providers: (status: ApprovalStatus) =>
    api.get("/admin/providers", { params: { status } }).then((r) => r.data.data as Provider[]),
  provider: (id: number | string) =>
    api.get(`/admin/provider/${id}`).then((r) => r.data.data as Provider),
  updateStatus: (id: number, status: ApprovalStatus) =>
    api.post(`/admin/provider/${id}/update`, { status }).then((r) => r.data.data as Provider),
};
