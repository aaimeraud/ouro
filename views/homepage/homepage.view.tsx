import PaletteSwitcher from "@/components/custom/home/PaletteSwitcher";
import type { Locale } from "@/lib/i18n/config";
import { getJsonLd, serializeJsonLd } from "@/lib/seo/json-ld";
import About from "@/views/homepage/sections/about.section";
import Activity from "@/views/homepage/sections/activity.section";
import Footer from "@/views/homepage/sections/footer.section";
import Profile from "@/views/homepage/sections/profile.section";
import Projects from "@/views/homepage/sections/projects.section";

type HomepageProps = {
  locale: Locale;
};

export default function Homepage({ locale }: HomepageProps) {
  return (
    // overflow-x-clip keeps the full-width hairlines from adding a horizontal scrollbar
    <div className="bg-paper text-ink selection:bg-heat/20 min-h-dvh overflow-x-clip transition-colors duration-200">
      <main className="border-line mx-auto min-h-dvh max-w-[608px] border-x px-6 sm:px-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getJsonLd(locale)),
          }}
        />
        <Profile locale={locale} />
        <About locale={locale} />
        <Activity locale={locale} />
        <Projects locale={locale} />
        <Footer locale={locale} />
      </main>
      <PaletteSwitcher />
    </div>
  );
}
