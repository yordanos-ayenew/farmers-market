import type { SVGProps } from "react";

export type FarmerIconName = "arrow-left" | "box" | "chevron" | "clipboard" | "close" | "edit" | "grid" | "location" | "menu" | "plus" | "search" | "sprout";

interface FarmerIconProps extends SVGProps<SVGSVGElement> {
  name: FarmerIconName;
}

export function FarmerIcon({ name, ...props }: FarmerIconProps) {
  const sharedProps = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.8 };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" {...props} {...sharedProps}>
      {name === "arrow-left" && <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>}
      {name === "grid" && <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>}
      {name === "box" && <><path d="m3 7 9-4 9 4-9 4-9-4Z" /><path d="M3 7v10l9 4 9-4V7" /><path d="M12 11v10" /></>}
      {name === "clipboard" && <><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4.5a3 3 0 0 1 6 0" /><path d="M9 11h6M9 15h6" /></>}
      {name === "sprout" && <><path d="M12 21V10" /><path d="M12 13C7 13 4 10 4 5c5 0 8 3 8 8Z" /><path d="M12 10c0-4 2.5-7 8-7 0 5-3 8-8 8" /></>}
      {name === "location" && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
      {name === "chevron" && <path d="m9 18 6-6-6-6" />}
      {name === "menu" && <><path d="M4 7h16M4 12h16M4 17h16" /></>}
      {name === "close" && <><path d="m6 6 12 12M18 6 6 18" /></>}
      {name === "search" && <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>}
      {name === "edit" && <><path d="M12 20h8" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" /></>}
      {name === "plus" && <path d="M12 5v14M5 12h14" />}
    </svg>
  );
}
