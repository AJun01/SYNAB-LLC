import { useId, type SVGProps } from "react";

/**
 * SYNAB block "S" mark. Negative space (the two square notches + connecting
 * slits) is punched out via a mask, so it renders correctly on any background.
 * Fill follows `currentColor` — set the color with a text-* utility.
 */
export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  const maskId = useId();
  return (
    <svg
      viewBox="0 0 128 128"
      role="img"
      aria-label="SYNAB"
      fill="currentColor"
      className={className}
      {...props}
    >
      <defs>
        <mask id={maskId}>
          <rect x="27" y="15.5" width="74" height="97.5" rx="2.5" fill="white" />
          {/* upper square notch */}
          <rect x="64" y="34.5" width="19" height="19.5" fill="black" />
          {/* upper slit (extends right from notch to edge) */}
          <rect x="82.5" y="52" width="18.5" height="3" fill="black" />
          {/* lower square notch */}
          <rect x="45.5" y="75" width="19" height="19.5" fill="black" />
          {/* lower slit (extends left from notch to edge) */}
          <rect x="27" y="72.5" width="18.5" height="3" fill="black" />
        </mask>
      </defs>
      <rect
        x="27"
        y="15.5"
        width="74"
        height="97.5"
        rx="2.5"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
