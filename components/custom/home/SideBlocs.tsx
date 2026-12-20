"use client";

import type { Bloc } from "@/lib/blocs";
import { cn } from "cn";
import Image from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type BlocsContextValue = {
  blocs: Bloc[];
  /** Shared across every margin cell, so each hover shows the next photo. */
  next: () => Bloc;
};

const BlocsContext = createContext<BlocsContextValue | null>(null);

export function BlocsProvider({
  blocs,
  children,
}: {
  blocs: Bloc[];
  children: ReactNode;
}) {
  const counter = useRef(0);

  useEffect(() => {
    // Start somewhere different on each visit.
    counter.current = Math.floor(Math.random() * Math.max(blocs.length, 1));
  }, [blocs.length]);

  const next = () => {
    const bloc = blocs[counter.current % blocs.length];
    counter.current += 1;
    return bloc;
  };

  return (
    <BlocsContext.Provider value={{ blocs, next }}>
      {children}
    </BlocsContext.Provider>
  );
}

/**
 * One empty margin cell beside a section. Hovering it reveals a photo, a
 * different one each time. Desktop only: touch screens have no hover.
 */
export function SideBloc({ side }: { side: "left" | "right" }) {
  const context = useContext(BlocsContext);
  const [bloc, setBloc] = useState<Bloc | null>(null);
  const [visible, setVisible] = useState(false);

  if (!context || context.blocs.length === 0) return null;
  const show = () => {
    setBloc(context.next());
    setVisible(true);
  };

  return (
    <div
      aria-hidden
      onPointerEnter={show}
      onPointerLeave={() => setVisible(false)}
      className={cn(
        "group/bloc absolute inset-y-0 hidden w-[calc((100vw-608px)/2)] lg:block print:hidden",
        side === "left"
          ? "right-[calc(100%+2.5rem)]"
          : "left-[calc(100%+2.5rem)]",
      )}
    >
      {/* A faint mark so the empty margin reads as a place, not a gap */}
      <span
        className={cn(
          "text-ink-muted/40 absolute top-1/2 left-1/2 -translate-1/2 font-mono text-xs transition-opacity duration-200",
          visible && "opacity-0",
        )}
      >
        +
      </span>

      {bloc && (
        <figure
          className={cn(
            "absolute inset-6 flex flex-col gap-2 transition-[opacity,scale] ease-out",
            visible
              ? "scale-100 opacity-100 duration-300"
              : "scale-[0.98] opacity-0 duration-200",
          )}
        >
          <div className="ring-line relative min-h-0 flex-1 overflow-hidden rounded-lg ring-1">
            <Image
              src={bloc.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, 0px"
              className="object-cover"
            />
          </div>
          <figcaption className="text-ink-muted font-mono text-[10px]">
            {bloc.caption}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
