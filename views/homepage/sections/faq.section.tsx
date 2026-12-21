import FaqChat from "@/components/custom/home/FaqChat";
import { faq } from "@/lib/data/faq.data";
import type { Locale } from "@/lib/i18n/config";
import type { CSSProperties } from "react";

type FaqProps = {
  locale: Locale;
};

const Faq = ({ locale }: FaqProps) => (
  <section
    style={{ "--enter": 4 } as CSSProperties}
    className="page-enter rule-top flex flex-col gap-3 py-10"
  >
    <h2 className="text-ink-muted font-mono text-xs">{faq.title[locale]}</h2>

    {/* Only the current language is sent to the browser */}
    <FaqChat
      bot={faq.bot}
      labels={{
        title: faq.title[locale],
        reset: faq.reset[locale],
        you: faq.you[locale],
        greeting: faq.greeting[locale],
        done: faq.done[locale],
      }}
      items={faq.items.map(({ question, answer }) => ({
        question: question[locale],
        answer: answer[locale],
      }))}
    />
  </section>
);

export default Faq;
