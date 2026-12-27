"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { OrderActionPanel } from "../components/orders/OrderActionPanel";
import { OrderInfoCards } from "../components/orders/OrderInfoCards";
import { OrderItemsTable } from "../components/orders/OrderItemsTable";
import { OrderProgressTracker } from "../components/orders/OrderProgressTracker";
import { OrderStatusPill } from "../components/orders/OrderStatusPill";
import { FarmerIcon } from "../components/navigation/FarmerIcon";
import { useFarmerOrder } from "../hooks/useFarmerOrder";
import { useFarmerOrderMutations } from "../hooks/useFarmerOrderMutations";
import { formatDate } from "../utils/date";

export function FarmerOrderDetailsPage({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { status, order, retry } = useFarmerOrder(orderId);
  const { confirmOrder, completeOrder, isSubmitting } = useFarmerOrderMutations();
  const [actionError, setActionError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (status === "loading")
    return (
      <div className="space-y-4" aria-busy="true">
        {Array.from({ length: 4 }, (_, i) => (
          <div className="h-28 animate-pulse rounded-[var(--farmer-radius-card)] bg-[var(--farmer-surface)]" key={i} />
        ))}
      </div>
    );

  if (status === "error" || order === null)
    return (
      <section className="rounded-[var(--farmer-radius-card)] border border-[#efcfca] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--farmer-danger-text)]">ORDER UNAVAILABLE</p>
        <h1 className="mt-3 text-2xl font-semibold text-[var(--farmer-danger-text)]">Order unavailable</h1>
        <p className="mt-2 text-[var(--farmer-muted)]">This pickup order could not be loaded. It may have been removed or you may not have access.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" onClick={retry} type="button">Try again</button>
          <Link className="inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]" href="/farmer/orders">Back to orders</Link>
        </div>
      </section>
    );

  const runAction = async (action: () => Promise<unknown>) => {
    try {
      setActionError(null);
      await action();
      router.refresh();
      retry();
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Couldn't update this order. Please try again.");
      retry();
    }
  };

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(order.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const itemCount = order.items.length;

  return (
    <div className="space-y-6">
      {/* Top bar: back link + utility actions */}
      <div className="farmer-no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          className="inline-flex items-center gap-1.5 font-semibold text-[var(--farmer-green-700)] transition-colors hover:text-[var(--farmer-green-800)]"
          href="/farmer/orders"
        >
          <FarmerIcon className="size-4" name="arrow-left" />
          Back to orders
        </Link>
        <div className="flex flex-wrap gap-2">
          <button
            className="inline-flex min-h-10 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-4 text-sm font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]"
            onClick={() => void copyReference()}
            type="button"
          >
            {copied ? "Reference copied" : "Copy reference"}
          </button>
          <button
            className="inline-flex min-h-10 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-4 text-sm font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)]"
            onClick={() => window.print()}
            type="button"
          >
            Print pickup slip
          </button>
        </div>
      </div>

      {/* Order header card */}
      <header className="farmer-print-card rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 shadow-[0_1px_2px_rgba(23,61,45,0.03)] sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">PICKUP ORDER</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--farmer-text)] sm:text-5xl">
              Order {order.reference}
            </h1>
            <p className="mt-3 text-base text-[var(--farmer-muted)] sm:text-lg">
              Placed {formatDate(order.createdUtc)}
              <span aria-hidden="true" className="mx-2 text-[var(--farmer-border)]">·</span>
              {itemCount} {itemCount === 1 ? "product" : "products"}
            </p>
          </div>
          <OrderStatusPill status={order.status} />
        </div>
      </header>

      {/* Page-level action error */}
      {actionError ? (
        <p className="rounded-[var(--farmer-radius-control)] border border-[#efcfca] bg-[var(--farmer-danger-bg)] p-4 font-medium text-[var(--farmer-danger-text)]" role="alert">
          {actionError}
        </p>
      ) : null}

      {/* Progress tracker — full width */}
      <OrderProgressTracker status={order.status} />

      {/*
        Two-column layout (Figma):
          Left (wider): Order items table
          Right (narrower): Customer + Pickup info cards, then Action panel
        On mobile/tablet: stacks in reading order.
      */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
        {/* Left column */}
        <OrderItemsTable items={order.items} totalAmountEtb={order.totalAmountEtb} />

        {/* Right column */}
        <div className="space-y-6">
          <OrderInfoCards order={order} />
          <OrderActionPanel
            isSubmitting={isSubmitting}
            onComplete={() => void runAction(() => completeOrder(order.id))}
            onConfirm={() => void runAction(() => confirmOrder(order.id))}
            orderId={order.id}
            status={order.status}
          />
        </div>
      </div>
    </div>
  );
}
