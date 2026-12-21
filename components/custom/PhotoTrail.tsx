"use client";

import type { Bloc } from "@/lib/blocs";
import { cn } from "cn";
import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/** Width of the centred column, in px (matches PageShell). */
const COLUMN = 700;
/** Distance the cursor travels before the next photo drops. */
const SPACING = 120;
/** Photos kept on screen while the cursor moves. */
const MAX_VISIBLE = 5;
/** Once the cursor stops, the photos stay this long before fading, oldest first. */
const LINGER = 1000;
const STAGGER = 140;
const FADE = 320;

type Photo = {
  id: number;
  src: string;
  caption: string;
  x: number;
  y: number;
  width: number;
  rotate: number;
  leaving: boolean;
};

/**
 * URL for one image, small enough for the trail. next/image only resizes
 * raster formats, so an SVG is used as it is.
 */
const optimised = (bloc: Bloc) => {
  if (bloc.src.endsWith(".svg")) return bloc.src;
  return getImageProps({ src: bloc.src, alt: "", width: 640, height: 800 })
    .props.src as string;
};

/**
 * A trail of photos that follows the mouse in the page margins, never over the
 * text column. Each photo stays where it appeared on the page while it
 * scrolls. Desktop mice only. To spare slow connections, nothing loads up
 * front: each photo is fetched just before its turn.
 */
export default function PhotoTrail({ blocs }: { blocs: Bloc[] }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const counter = useRef(0);
  const nextId = useRef(0);
  const idle = useRef<ReturnType<typeof setTimeout>[]>([]);
  /** Mirror of `photos` for the event handlers, which must not read stale state. */
  const live = useRef<Photo[]>([]);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (blocs.length === 0) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    counter.current = Math.floor(Math.random() * blocs.length);

    const preload = (index: number) => {
      const image = new window.Image();
      image.src = optimised(blocs[index % blocs.length]);
    };

    const clearIdle = () => {
      idle.current.forEach(clearTimeout);
      idle.current = [];
    };

    const fadeOut = (id: number) => {
      live.current = live.current.map((p) =>
        p.id === id ? { ...p, leaving: true } : p,
      );
      setPhotos((list) =>
        list.map((p) => (p.id === id ? { ...p, leaving: true } : p)),
      );
      setTimeout(() => {
        live.current = live.current.filter((p) => p.id !== id);
        setPhotos((list) => list.filter((p) => p.id !== id));
      }, FADE);
    };

    const onMove = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== "mouse") return;
      const margin = (window.innerWidth - COLUMN) / 2;
      const inLeft = event.clientX < margin;
      const inRight = event.clientX > window.innerWidth - margin;
      // Narrow screens have no room for a readable photo beside the column.
      if (margin < 220 || (!inLeft && !inRight)) {
        last.current = null;
        return;
      }

      const previous = last.current;
      if (
        previous &&
        Math.hypot(event.clientX - previous.x, event.clientY - previous.y) <
          SPACING
      ) {
        return;
      }
      last.current = { x: event.clientX, y: event.clientY };

      const width = Math.min(300, margin - 40);
      const height = width * 1.25;
      const minX = inLeft ? 20 : window.innerWidth - margin + 20;
      const maxX = inLeft
        ? margin - 20 - width
        : window.innerWidth - 20 - width;
      const x = Math.min(Math.max(event.clientX - width / 2, minX), maxX);
      // Placed on the page, not the screen: the photo scrolls away with the content.
      // The container spans the whole page, so its top is the page origin.
      const page = layer.current?.getBoundingClientRect();
      if (!page) return;
      const onScreen = Math.min(
        Math.max(event.clientY - height / 2, 16),
        window.innerHeight - height - 16,
      );
      // Near the bottom, stay inside the page (caption included) so it never grows.
      const y = Math.min(onScreen - page.top, page.height - height - 40);

      const bloc = blocs[counter.current % blocs.length];
      counter.current += 1;
      preload(counter.current);

      const photo: Photo = {
        id: nextId.current++,
        src: optimised(bloc),
        caption: bloc.caption,
        x,
        y,
        width,
        rotate: Math.round((Math.random() - 0.5) * 6),
        leaving: false,
      };

      // Drop the oldest photos so at most MAX_VISIBLE stay on screen.
      const alive = live.current.filter((p) => !p.leaving);
      alive
        .slice(0, Math.max(0, alive.length - MAX_VISIBLE + 1))
        .forEach((p) => fadeOut(p.id));
      setPhotos((list) => [...list, photo]);
      live.current = [...live.current, photo];

      // Every movement restarts the linger: the trail only clears once the mouse rests.
      clearIdle();
      idle.current.push(
        setTimeout(() => {
          live.current
            .filter((p) => !p.leaving)
            .forEach((p, order) =>
              idle.current.push(
                setTimeout(() => fadeOut(p.id), order * STAGGER),
              ),
            );
          last.current = null;
        }, LINGER),
      );
    };

    preload(counter.current);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      clearIdle();
    };
  }, [blocs]);

  return (
    <div
      ref={layer}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden print:hidden"
    >
      {photos.map((photo, index) => (
        <figure
          key={photo.id}
          className={cn(
            "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-90 absolute flex flex-col gap-1.5 transition-[opacity,scale] duration-300 ease-out",
            photo.leaving && "scale-95 opacity-0",
          )}
          style={{
            left: photo.x,
            top: photo.y,
            width: photo.width,
            rotate: `${photo.rotate}deg`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- already an optimised next/image URL */}
          <img
            src={photo.src}
            alt=""
            className="aspect-[4/5] w-full rounded-lg object-cover shadow-xl ring-1 shadow-black/15 ring-black/5"
          />
          {/* Only the newest photo names itself, to keep the trail quiet */}
          {index === photos.length - 1 && !photo.leaving && (
            <figcaption className="text-ink-muted font-mono text-[10px]">
              {photo.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
