import { recommendation } from "@/lib/data/recommendations.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@sglara/cn";

type RecommendationsProps = {
  locale: Locale;
};

const Recommendations = ({ locale }: RecommendationsProps) => {
  const { recommendations: t } = getDictionary(locale);

  return (
    <section className={cn("flex flex-col gap-3")}>
      <h2
        className={cn(
          "text-md w-fit font-bold text-neutral-950 lg:text-xl dark:text-neutral-50",
        )}
      >
        {t.title}
      </h2>

      <figure className="flex flex-col gap-3">
        <blockquote className="flex flex-col gap-3 border-l-2 border-neutral-300 pl-4 text-sm text-neutral-800 italic dark:border-neutral-600 dark:text-neutral-50">
          {t.quote.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </blockquote>
        <figcaption className="text-sm">
          <span className="font-semibold">{recommendation.name}</span>
          <br />
          <span className="text-neutral-600 dark:text-neutral-400">
            {t.role}
          </span>
        </figcaption>
      </figure>
    </section>
  );
};

export default Recommendations;
