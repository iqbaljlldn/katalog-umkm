import type { Merchant, MerchantTier } from "../types/merchant";
import { formatMinOrder } from "../utils/merchantFormat";
import StatusBadge, { type BadgeVariant } from "./StatusBadge";

const TIER_BADGE: Record<
  MerchantTier,
  { label: string; variant: BadgeVariant }
> = {
  verified: { label: "Verified", variant: "success" },
  unggulan: { label: "Unggulan", variant: "warning" },
  reguler: { label: "Reguler", variant: "neutral" },
};

interface MerchantCardProps {
  merchant: Merchant;
  onDelete: (id: number) => Promise<void>;
}

export default function MerchantCard({
  merchant,
  onDelete,
}: MerchantCardProps) {
  const tierBadge = TIER_BADGE[merchant.tier];

  async function handleDeleteClick() {
    const isConfirmed = window.confirm(
      `Apakah anda yakin ingin menghapus "${merchant.name}"?`,
    );
    if (isConfirmed) {
      await onDelete(merchant.id);
    }
  }

  return (
    <article
      className={
        merchant.is_open ? "merchant-card" : "merchant-card merchant-closed"
      }
    >
      <div className="merchant-card-header">
        <h3>{merchant.name}</h3>
        <div className="merchant-badges">
          <StatusBadge
            label={merchant.is_open ? "Buka" : "Tutup"}
            variant={merchant.is_open ? "success" : "danger"}
          />
          <StatusBadge label={tierBadge.label} variant={tierBadge.variant} />
        </div>
      </div>

      <p className="merchant-meta">
        <span>📍 {merchant.city}</span>
        <span>⭐ {merchant.rating.toFixed(1)}</span>
      </p>

      <p className="merchant-min-order">{formatMinOrder(merchant.min_order)}</p>

      {merchant.promo_text && (
        <p className="merchant-promo">🔥 {merchant.promo_text}</p>
      )}

      <button type="button" onClick={handleDeleteClick}>
        Hapus
      </button>
    </article>
  );
}
