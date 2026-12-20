"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Pixels per side of the dithered version: one dot per CSS pixel at the 64px display size. */
const RESOLUTION = 64;

/** Below 1, lifts the mid-tones so the light wall reads as paper, not as grey dots. */
const GAMMA = 0.7;

/** 8×8 Bayer matrix: ordered thresholds that turn grey levels into a dot pattern. */
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

/**
 * Reads a theme colour as [r, g, b]. The CSS build may shorten hex values
 * (#ffffff → #fff), so the canvas normalises whatever format it gets.
 */
function readColor(
  context: CanvasRenderingContext2D,
  name: string,
): [number, number, number] {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  context.fillStyle = "#808080";
  context.fillStyle = value;
  const hex =
    /^#([0-9a-f]{6})$/i.exec(String(context.fillStyle))?.[1] ?? "808080";
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [
    number,
    number,
    number,
  ];
}

const luminance = ([r, g, b]: [number, number, number]) =>
  0.2126 * r + 0.7152 * g + 0.0722 * b;

type DitherPortraitProps = {
  src: string;
  alt: string;
};

/**
 * The portrait as a two-colour ordered dither, drawn in the palette's ink and
 * surface colours. Hovering reveals the original photo. It redraws whenever the
 * theme or palette changes on <html>.
 */
export default function DitherPortrait({ src, alt }: DitherPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) return;

    const image = new window.Image();
    image.src = src;

    const draw = () => {
      if (!image.complete || image.naturalWidth === 0) return;

      // Flatten transparency on white, then sample down to the dot grid.
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, RESOLUTION, RESOLUTION);
      context.imageSmoothingQuality = "high";
      context.drawImage(image, 0, 0, RESOLUTION, RESOLUTION);
      const pixels = context.getImageData(0, 0, RESOLUTION, RESOLUTION);
      const data = pixels.data;

      const greys: number[] = [];
      for (let i = 0; i < data.length; i += 4) {
        greys.push(luminance([data[i], data[i + 1], data[i + 2]]) / 255);
      }

      // Stretch the contrast so a soft photo still gives a readable pattern.
      const sorted = [...greys].sort((a, b) => a - b);
      const low = sorted[Math.floor(sorted.length * 0.02)];
      const high = sorted[Math.floor(sorted.length * 0.98)];
      const range = Math.max(high - low, 0.01);

      const brand = readColor(context, "--brand");
      const surface = readColor(context, "--surface");
      // Light pixels take the lighter colour, so the photo reads the same in dark mode.
      const [darkInk, lightInk] =
        luminance(brand) < luminance(surface)
          ? [brand, surface]
          : [surface, brand];

      greys.forEach((grey, index) => {
        const x = index % RESOLUTION;
        const y = Math.floor(index / RESOLUTION);
        const level = Math.min(Math.max((grey - low) / range, 0), 1) ** GAMMA;
        const color = level > BAYER[(y % 8) * 8 + (x % 8)] ? lightInk : darkInk;
        data.set([...color, 255], index * 4);
      });

      context.putImageData(pixels, 0, 0);
    };

    image.addEventListener("load", draw);
    draw();

    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-palette"],
    });

    return () => {
      image.removeEventListener("load", draw);
      observer.disconnect();
    };
  }, [src]);

  return (
    <div className="group/portrait bg-surface ring-line relative size-16 shrink-0 overflow-hidden rounded-xl ring-1">
      <canvas
        ref={canvasRef}
        width={RESOLUTION}
        height={RESOLUTION}
        aria-hidden
        className="absolute inset-0 size-full transition-opacity duration-300 ease-out [image-rendering:pixelated] group-hover/portrait:opacity-0"
      />
      <Image
        src={src}
        alt={alt}
        width={128}
        height={128}
        loading="eager"
        className="size-full opacity-0 transition-opacity duration-300 ease-out group-hover/portrait:opacity-100"
      />
    </div>
  );
}
