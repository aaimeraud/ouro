import PageShell, { Row } from "@/components/custom/PageShell";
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
    <PageShell>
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
    </PageShell>
  );
}
