import type { CSSProperties } from "react";

/*
 * Two dithered flowers that overflow the footer box: they rise past its top edge and
 * out past its side corners. The footer's text sits in the middle, with a gutter as
 * wide as the flowers, so they never sit behind the links. The mask fades the top of
 * the layer out, so whatever bleeds above the footer stays faint.
 * Each flower sways slowly with its own timing; motion-safe only.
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
    className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 [mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
  >
    <div
      className="motion-safe:animate-footer-sway bg-brand absolute bottom-0 -left-6 aspect-[5/4] w-28 origin-bottom sm:w-52"
      style={
        {
          ...flowerMask("/images/footer/orchid.webp"),
          "--sway-duration": "11s",
          "--sway-delay": "0s",
        } as CSSProperties
      }
    />
    <div
      className="motion-safe:animate-footer-sway bg-brand absolute right-[-1.5rem] bottom-0 aspect-square w-28 origin-bottom sm:w-52"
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
