"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BasketIcon } from "@/components/icons/market-icons";

export default function Navbar() {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isOrdersPage = pathname === "/orders" || pathname.startsWith("/orders/");

  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link className={pathname === "/" ? "nav-active" : undefined} href="/#market">
          Browse market
        </Link>
        <Link className={isOrdersPage ? "nav-active" : undefined} href="/orders">
          My orders
        </Link>
        <Link className={isAuthPage ? "nav-active" : undefined} href="/login">
          Log in
        </Link>
        <Link className="order-button" href="/order">
          <BasketIcon />
          <span>Order</span>
        </Link>
      </nav>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <Link className={isOrdersPage ? "underline underline-offset-4" : undefined} href="/orders">
          Orders
        </Link>
        <Link className={isAuthPage ? "underline underline-offset-4" : undefined} href="/login">
          Log in
        </Link>
        <Link href="/order" aria-label="View order">
          <BasketIcon />
        </Link>
      </nav>
    </>
  );
}
