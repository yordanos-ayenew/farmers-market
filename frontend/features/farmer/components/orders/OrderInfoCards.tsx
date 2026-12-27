import type { FarmerOrder } from "../../types/domain";

/* Inline SVG icons scoped to this component — avoids adding new FarmerIconName values */
function IconPerson() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" className="size-4 shrink-0 text-[var(--farmer-muted)]">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function IconEnvelope() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" className="size-4 shrink-0 text-[var(--farmer-muted)]">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" className="size-4 shrink-0 text-[var(--farmer-muted)]">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" className="size-4 shrink-0 text-[var(--farmer-muted)]">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-[var(--farmer-muted)]">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-[var(--farmer-text)]">{value}</p>
      </div>
    </div>
  );
}

export function OrderInfoCards({ order }: { order: FarmerOrder }) {
  return (
    <div className="space-y-4">
      {/* Customer card */}
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
        <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">
          Customer
        </p>
        <div className="space-y-3">
          <InfoRow
            icon={<IconPerson />}
            label="Customer name"
            value={order.customerName}
          />
          <InfoRow
            icon={<IconEnvelope />}
            label="Contact email"
            value={order.customerContact ?? "Not provided"}
          />
        </div>
      </section>

      {/* Pickup details card */}
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
        <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">
          Pickup details
        </p>
        <div className="space-y-3">
          <InfoRow
            icon={<IconMapPin />}
            label="Farm gate"
            value={order.farmName ?? "Your farm"}
          />
          <InfoRow
            icon={<IconMapPin />}
            label="Area"
            value={order.pickupArea ?? "Not set"}
          />
          <InfoRow
            icon={<IconClock />}
            label="Timing"
            value={order.pickupTiming ?? "By arrangement"}
          />
        </div>
        <p className="mt-4 text-xs leading-5 text-[var(--farmer-muted)]">
          {order.paymentNote ?? "Payment is arranged outside the app."}
        </p>
      </section>
    </div>
  );
}
