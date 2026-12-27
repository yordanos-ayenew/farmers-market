import type { FarmerOrder } from "../../types/domain";

export function OrderInfoCards({ order }: { order: FarmerOrder }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">CUSTOMER</p>
        <h2 className="mt-3 text-2xl font-semibold">Customer information</h2>
        <dl className="mt-5 space-y-4">
          <div><dt className="text-sm text-[var(--farmer-muted)]">Name</dt><dd className="mt-1 font-semibold">{order.customerName}</dd></div>
          <div><dt className="text-sm text-[var(--farmer-muted)]">Contact</dt><dd className="mt-1 font-medium text-[var(--farmer-muted)]">{order.customerContact ?? "Not provided"}</dd></div>
        </dl>
      </section>
      <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">PICKUP</p>
        <h2 className="mt-3 text-2xl font-semibold">Pickup details</h2>
        <dl className="mt-5 space-y-4">
          <div><dt className="text-sm text-[var(--farmer-muted)]">Farm</dt><dd className="mt-1 font-semibold">{order.farmName ?? "Your farm"}</dd></div>
          <div><dt className="text-sm text-[var(--farmer-muted)]">Area</dt><dd className="mt-1 font-medium text-[var(--farmer-muted)]">{order.pickupArea ?? "Pickup area not set"}</dd></div>
          <div><dt className="text-sm text-[var(--farmer-muted)]">Timing</dt><dd className="mt-1 font-medium text-[var(--farmer-muted)]">{order.pickupTiming ?? "By arrangement"}</dd></div>
        </dl>
        <p className="mt-5 rounded-[var(--farmer-radius-control)] bg-[var(--farmer-sage-50)] px-4 py-3 text-sm text-[var(--farmer-muted)]">{order.paymentNote ?? "Payment is arranged outside the app."}</p>
      </section>
    </div>
  );
}
