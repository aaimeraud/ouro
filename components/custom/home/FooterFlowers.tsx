import type { CSSProperties } from "react";

type Flower = {
  /** WebP mask in public/images/footer (dithered, alpha only: the colour comes from CSS) */
  src: string;
  /** Tailwind classes: size, horizontal position and visibility per breakpoint */
  className: string;
  /** Sway timing, varied per flower so they never move in step */
  style: CSSProperties & { "--sway-duration": string; "--sway-delay": string };
};

/*
 * Three flowers at the bottom of the footer, never full height and never behind
 * text. They are placed by hand (no mirror symmetry) and sway very slowly. The
 * wrapper fades the top of the band out so the flowers never hit a hard edge.
 */
const flowers: Flower[] = [
  {
    src: "/images/footer/orchid.webp",
    className: "left-[3%] bottom-[-8%] w-32 sm:left-[4%] sm:w-44",
    style: { "--sway-duration": "11s", "--sway-delay": "0s" },
  },
  {
    src: "/images/footer/lily-stem.webp",
    className: "hidden left-[40%] bottom-[-14%] w-24 sm:block sm:w-32",
    style: { "--sway-duration": "13s", "--sway-delay": "-4s" },
  },
  {
    src: "/images/footer/lily-bloom.webp",
    className: "right-[2%] bottom-[-10%] w-32 sm:right-[6%] sm:w-40",
    style: { "--sway-duration": "9s", "--sway-delay": "-2s" },
  },
];

const FooterFlowers = () => (
  <div
    aria-hidden
    className="relative h-32 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_45%)] sm:h-48"
  >
    {flowers.map((flower) => (
      <div
        key={flower.src}
        className={`motion-safe:animate-footer-sway bg-brand absolute aspect-square origin-bottom ${flower.className}`}
        style={{
          ...flower.style,
          maskImage: `url(${flower.src})`,
          WebkitMaskImage: `url(${flower.src})`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "bottom",
          WebkitMaskPosition: "bottom",
        }}
      />
    ))}
  </div>
);

export default FooterFlowers;
