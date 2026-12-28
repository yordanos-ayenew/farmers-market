import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function LeafMark(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><path d="M19.7 4.3C12.4 3.8 6.1 6.5 6.1 12.5c0 3.8 2.7 6.2 6.1 6.2 5.2 0 7.5-5.8 7.5-14.4Z" fill="currentColor"/><path d="M4.5 20c2.1-4.8 5.5-8.1 10.1-10.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;
}

export function SearchIcon(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><circle cx="10.8" cy="10.8" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>;
}

export function PinIcon(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7"/></svg>;
}

export function BasketIcon(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><path d="m4 9 1.3 10h13.4L20 9H4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="m8 9 4-5 4 5M8 12v4m4-4v4m4-4v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
