import { BasketIcon } from "@/components/icons/market-icons";

export default function Navbar() {
  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a className="nav-active" href="/#market">Browse market</a>
        <a href="/#orders">My orders</a>
        <a href="/#login">Log in</a>
        <a className="order-button" href="/#order"><BasketIcon /><span>Order</span></a>
      </nav>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <a href="/#login">Log in</a>
        <a href="/#order" aria-label="View order"><BasketIcon /></a>
      </nav>
    </>
  );
}
