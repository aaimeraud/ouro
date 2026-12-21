import PageShell from "@/components/custom/PageShell";
import type { Locale } from "@/lib/i18n/config";
import { getJsonLd, serializeJsonLd } from "@/lib/seo/json-ld";
import About from "@/views/homepage/sections/about.section";
import Activity from "@/views/homepage/sections/activity.section";
import Faq from "@/views/homepage/sections/faq.section";
import Footer from "@/views/homepage/sections/footer.section";
import Profile from "@/views/homepage/sections/profile.section";
import Projects from "@/views/homepage/sections/projects.section";
import Recommendations from "@/views/homepage/sections/recommendations.section";

type HomepageProps = {
  locale: Locale;
};

export default function Homepage({ locale }: HomepageProps) {
  return (
    <PageShell>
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
      <Recommendations locale={locale} />
      <Faq locale={locale} />
      <Footer locale={locale} />
    </PageShell>
  );
}
