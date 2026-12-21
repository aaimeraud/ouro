import type { CSSProperties } from "react";

/*
 * Two dithered flowers at the far corners of the footer, below the links so they
 * never sit behind text. The mask fades the top edge out. Each flower sways slowly,
 * with its own timing so the two never move in step; motion-safe only.
 */
const flowerMask = (src: string): CSSProperties => ({
  maskImage: `url(${src})`,
  WebkitMaskImage: `url(${src})`,
  maskSize: "contain",
  WebkitMaskSize: "contain",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "bottom",
  WebkitMaskPosition: "bottom",
});

const FooterFlowers = () => (
  <div
    aria-hidden
    className="relative h-36 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_60%)] sm:h-52"
  >
    <div
      className="motion-safe:animate-footer-sway bg-brand absolute bottom-0 left-0 aspect-[5/4] w-32 origin-bottom sm:w-44"
      style={
        {
          ...flowerMask("/images/footer/orchid.webp"),
          "--sway-duration": "11s",
          "--sway-delay": "0s",
        } as CSSProperties
      }
    />
    <div
      className="motion-safe:animate-footer-sway bg-brand absolute right-0 bottom-0 aspect-square w-32 origin-bottom sm:w-44"
      style={
        {
          ...flowerMask("/images/footer/lily-bloom.webp"),
          "--sway-duration": "9s",
          "--sway-delay": "-2s",
        } as CSSProperties
      }
    />
  </div>
);

export default FooterFlowers;
