import PhotoTrail from "@/components/custom/PhotoTrail";
import { getBlocs } from "@/lib/blocs";
import type { ReactNode } from "react";

/**
 * The shared page frame: warm paper, a narrow ruled column and the photo trail
 * in the margins. Home, /now and /cv are all built inside it.
 */
export default async function PageShell({ children }: { children: ReactNode }) {
  const blocs = await getBlocs();

  return (
    // relative: the photo trail is positioned against the whole page.
    // overflow-x-clip keeps anything wider than the screen from adding a horizontal scrollbar
    <div className="bg-paper text-ink selection:bg-heat/20 relative min-h-dvh overflow-x-clip transition-colors duration-200 print:bg-transparent">
      {/* The side rails only show once the column is narrower than the screen: below 700px they would sit on the screen edges */}
      <main className="border-line mx-auto min-h-dvh max-w-[700px] px-6 min-[700px]:border-x sm:px-10 print:max-w-none print:border-none print:px-0">
        {children}
      </main>
      <PhotoTrail blocs={blocs} />
    </div>
  );
}
