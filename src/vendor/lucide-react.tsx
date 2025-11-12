import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number | string };

function createIcon(path: React.ReactNode) {
  return React.forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 18, strokeWidth = 1.5, ...props },
    ref
  ) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {path}
      </svg>
    );
  });
}

export const Sun = createIcon(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </>
);

export const Moon = createIcon(
  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
);

export const Newspaper = createIcon(
  <>
    <path d="M4 19a2 2 0 0 1-2-2V5" />
    <path d="M22 5v13a2 2 0 0 1-2 2H6" />
    <path d="M18 17V3H8v18" />
    <path d="M12 7h4" />
    <path d="M12 11h4" />
    <path d="M10 7h.01" />
    <path d="M10 11h.01" />
    <path d="M10 15h8" />
  </>
);

export const Sparkles = createIcon(
  <>
    <path d="m5 3-1 3-3 1 3 1 1 3 1-3 3-1-3-1-1-3Z" />
    <path d="m17 3-1 3-3 1 3 1 1 3 1-3 3-1-3-1-1-3Z" />
    <path d="m11 21-1-3-3-1 3-1 1-3 1 3 3 1-3 1-1 3Z" />
  </>
);

export const ArrowUpRight = createIcon(
  <>
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </>
);
