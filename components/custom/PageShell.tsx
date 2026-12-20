import { BlocsProvider, SideBloc } from "@/components/custom/home/SideBlocs";
import { getBlocs } from "@/lib/blocs";
import type { ReactNode } from "react";

/** One band of the page: its content plus two margin cells that reveal a photo on hover. */
export function Row({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <SideBloc side="left" />
      <SideBloc side="right" />
    </div>
  );
}

/**
 * The shared page frame: warm paper, a narrow ruled column and the margin
 * photos. Every page (home, /now, /cv) is built from Rows inside it.
 */
export default async function PageShell({ children }: { children: ReactNode }) {
  const blocs = await getBlocs();

  return (
    // overflow-x-clip keeps the full-width hairlines from adding a horizontal scrollbar
    <div className="bg-paper text-ink selection:bg-heat/20 min-h-dvh overflow-x-clip transition-colors duration-200 print:bg-transparent">
      <BlocsProvider blocs={blocs}>
        <main className="border-line mx-auto min-h-dvh max-w-[608px] border-x px-6 sm:px-10 print:max-w-none print:border-none print:px-0">
          {children}
        </main>
      </BlocsProvider>
    </div>
  );
}
