import { formatRupiah } from "./format";

export function formatMinOrder(amount: number): string {
  return amount <= 0
    ? "Tanpa minimal order"
    : `Min. order ${formatRupiah(amount)}`;
}
