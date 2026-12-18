import type { Merchant } from "../types/merchant";
import request from "./http";

export async function getMerchants() {
  return await request<Merchant[]>({
    method: "GET",
    url: "/merchants",
  });
}
