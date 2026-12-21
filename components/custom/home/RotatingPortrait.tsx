"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

/** How long each photo stays on screen. */
const FRAME_DURATION_MS = 800;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type RotatingPortraitProps = {
  /** Photo paths, in the order they are shown. */
  sources: readonly string[];
  /** Same for every photo, because they all show the same person. */
  alt: string;
  /** Width and height in CSS pixels, so the layout never moves. */
  size: number;
};

/** Re-renders when a media query such as reduced motion changes. */
const useMediaQuery = (query: string) =>
  useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    // The server has no window: it renders the still photo.
    () => false,
  );

/** Re-renders when the user switches tab, so the timer can pause. */
const useIsTabVisible = () =>
  useSyncExternalStore(
    (onChange) => {
      document.addEventListener("visibilitychange", onChange);
      return () => document.removeEventListener("visibilitychange", onChange);
    },
    () => document.visibilityState === "visible",
    () => true,
  );

/**
 * Cycles through several photos of the same person.
 * Every photo is rendered up front and only one is shown (the others get the
 * `hidden` attribute), so screen readers only see the visible one. Hidden photos
 * are lazy-loaded: they download when they are first shown, not at page load.
 */
const RotatingPortrait = ({ sources, alt, size }: RotatingPortraitProps) => {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const isTabVisible = useIsTabVisible();
  const isCycling = !prefersReducedMotion && isTabVisible;

  useEffect(() => {
    if (!isCycling) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % sources.length);
    }, FRAME_DURATION_MS);

    // Stop the timer when the tab is hidden or the component unmounts.
    return () => window.clearInterval(timer);
  }, [isCycling, sources.length]);

  // Reduced motion always shows the first photo, even if the timer had moved on.
  const activeIndex = prefersReducedMotion ? 0 : index;

  return (
    <>
      {sources.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          width={size}
          height={size}
          // Only the visible frame is needed at first paint; hidden frames load when they are shown
          loading={i === activeIndex ? "eager" : "lazy"}
          hidden={i !== activeIndex}
          className="size-full object-cover"
        />
      ))}
    </>
  );
};

export default RotatingPortrait;
