import { BlocsProvider, SideBloc } from "@/components/custom/home/SideBlocs";
import { getBlocs } from "@/lib/blocs";
import type { Locale } from "@/lib/i18n/config";
import { getJsonLd, serializeJsonLd } from "@/lib/seo/json-ld";
import About from "@/views/homepage/sections/about.section";
import Activity from "@/views/homepage/sections/activity.section";
import Footer from "@/views/homepage/sections/footer.section";
import Profile from "@/views/homepage/sections/profile.section";
import Projects from "@/views/homepage/sections/projects.section";
import type { ReactNode } from "react";

type HomepageProps = {
  locale: Locale;
};

/** A section with its two margin cells, which reveal a photo on hover. */
function Row({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <SideBloc side="left" />
      <SideBloc side="right" />
    </div>
  );
}

export default async function Homepage({ locale }: HomepageProps) {
  const blocs = await getBlocs();

  return (
    // overflow-x-clip keeps the full-width hairlines from adding a horizontal scrollbar
    <div className="bg-paper text-ink selection:bg-heat/20 min-h-dvh overflow-x-clip transition-colors duration-200">
      <BlocsProvider blocs={blocs}>
        <main className="border-line mx-auto min-h-dvh max-w-[608px] border-x px-6 sm:px-10">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(getJsonLd(locale)),
            }}
          />
          {/* Profile and about share one row: no hairline separates them */}
          <Row>
            <Profile locale={locale} />
            <About locale={locale} />
          </Row>
          <Row>
            <Activity locale={locale} />
          </Row>
          <Row>
            <Projects locale={locale} />
          </Row>
          <Row>
            <Footer locale={locale} />
          </Row>
        </main>
      </BlocsProvider>
    </div>
  );
}
