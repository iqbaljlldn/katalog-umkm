import type {
  CreateMerchantInput,
  Merchant,
  UpdateMerchantInput,
} from "../types/merchant";
import request from "./http";

export async function getMerchants() {
  return await request<Merchant[]>({
    method: "GET",
    url: "/merchants",
  });
}

export async function createMerchant(data: CreateMerchantInput) {
  return await request<Merchant>({
    method: "POST",
    url: "/merchants",
    data,
  });
}

export async function updateMerchant(id: number, data: UpdateMerchantInput) {
  return await request<Merchant>({
    method: "PATCH",
    url: `/merchants/${id}`,
    data,
  });
}

export async function deleteMerchant(id: number) {
  return await request<void>({
    method: "DELETE",
    url: `/merchants/${id}`,
  });
}
