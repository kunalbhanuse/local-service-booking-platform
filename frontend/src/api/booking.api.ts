import { api } from "./axios";
import type { Booking, BookingInput, BookingStatus } from "@/types";

export const bookingApi = {
  create: (body: BookingInput) =>
    api.post("/booking/create", body).then((r) => r.data.data as Booking),
  mine: (status?: BookingStatus) =>
    api.get("/booking/my", { params: { status } }).then((r) => r.data.data as Booking[]),
  forProvider: (status?: BookingStatus) =>
    api
      .get("/booking/provider", { params: { status } })
      .then((r) => r.data.data as Booking[]),
  all: (status?: BookingStatus) =>
    api.get("/booking/all", { params: { status } }).then((r) => r.data.data as Booking[]),
  updateStatus: (id: number, status: Exclude<BookingStatus, "PENDING">) =>
    api.patch(`/booking/${id}/status`, { status }).then((r) => r.data.data as Booking),
};
