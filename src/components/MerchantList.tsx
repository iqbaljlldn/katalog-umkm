import type { Merchant } from "../types/merchant";
import MerchantCard from "./MerchantCard";

interface MerchantListProps {
  merchants: Merchant[];
  onDelete: (id: number) => Promise<void>;
}

export default function MerchantList({
  merchants,
  onDelete,
}: MerchantListProps) {
  if (merchants.length === 0) {
    return <p className="empty-message">Belum ada data merchant</p>;
  }

  const openCount = merchants.filter((merchant) => merchant.is_open).length;
  const closedCount = merchants.length - openCount;

  return (
    <section aria-label="Daftar merchant" className="merchant-list">
      <header className="merchant-list-header">
        <div>
          <h2 className="merchant-list-title">
            Merchant UMKM ({merchants.length})
          </h2>
          <p className="merchant-list-count">
            {openCount} Buka &middot; {closedCount} Tutup
          </p>
        </div>
      </header>

      <div className="merchant-grid">
        {merchants.map((merchant) => (
          <MerchantCard
            key={merchant.id}
            merchant={merchant}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}
