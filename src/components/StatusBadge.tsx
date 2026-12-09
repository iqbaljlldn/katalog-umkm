export type BadgeVariant = "success" | "warning" | "danger" | "neutral";

export interface StatusBadgeProps {
  label: string;
  variant: BadgeVariant;
}

export default function StatusBadge({ label, variant }: StatusBadgeProps) {
  return (
    <span className={`status-badge status-badge-${variant}`}>{label}</span>
  );
}
