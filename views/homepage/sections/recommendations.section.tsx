import { recommendation } from "@/lib/data/recommendations.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

type RecommendationsProps = {
  locale: Locale;
};

const Recommendations = ({ locale }: RecommendationsProps) => {
  const { recommendations: t } = getDictionary(locale);

  return (
    <section className="rule-top flex flex-col gap-3 py-10">
      <h2 className="text-ink-muted font-mono text-xs">{t.title}</h2>

      <figure className="flex flex-col gap-3">
        {/* Quote is plain text: the recommender has no link to show */}
        <blockquote className="border-line text-ink flex flex-col gap-3 border-l-2 pl-4 text-sm italic">
          {t.quote.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </blockquote>
        <figcaption className="text-sm">
          <span className="font-semibold">{recommendation.name}</span>
          <br />
          <span className="text-ink-muted">{t.role}</span>
        </figcaption>
      </figure>
    </section>
  );
};

export default Recommendations;
