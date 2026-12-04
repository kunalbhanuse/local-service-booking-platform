import { api } from "./axios";
import type {
  PageMeta,
  PublicService,
  PublicServiceDetail,
  Service,
  ServiceInput,
  ServiceMeta,
} from "@/types";

export interface ServiceQuery {
  q?: string;
  category?: string;
  city?: string;
  page?: number;
  limit?: number;
}

export const serviceApi = {
  browse: (params: ServiceQuery) =>
    api
      .get("/service/public", { params })
      .then((r) => r.data as { data: PublicService[]; meta: PageMeta }),
  meta: () => api.get("/service/public/meta").then((r) => r.data.data as ServiceMeta),
  detail: (id: number | string) =>
    api.get(`/service/public/${id}`).then((r) => r.data.data as PublicServiceDetail),
  mine: () => api.get("/service/mine").then((r) => r.data.data as Service[]),
  create: (body: ServiceInput) =>
    api.post("/service/register", body).then((r) => r.data.data as Service),
  update: (id: number, body: Partial<ServiceInput>) =>
    api.patch(`/service/update/${id}`, body).then((r) => r.data.data as Service),
  remove: (id: number) => api.delete(`/service/delete/${id}`),
};
