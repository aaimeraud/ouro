import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { getDictionary } from "@/lib/i18n";
import { pagePath, type Locale } from "@/lib/i18n/config";
import { LinkType } from "@/lib/types/links.types";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AskAiMenu } from "./about-actions/ask-ai-menu";
import { LanguageMenu } from "./about-actions/language-menu";
import { ResumeButton } from "./about-actions/resume-button";
import { quietActionStyles } from "./about-actions/styles";

type AboutProps = {
  locale: Locale;
};

const linkStyles =
  "font-medium text-brand underline decoration-brand/25 underline-offset-4 transition-colors hover:decoration-brand";

const About = ({ locale }: AboutProps) => {
  const t = getDictionary(locale);

  return (
    <section className="flex flex-col gap-6 pb-10">
      {/* Visually hidden heading: gives the section its h2 for heading order without changing the design */}
      <h2 className="sr-only">{t.about.sectionTitle}</h2>

      <div className="text-ink flex flex-col gap-3 text-[15px] leading-relaxed">
        <p>
          <span className="font-semibold">{t.about.highlight}</span>{" "}
          {t.about.intro}
        </p>
        <p>
          {t.about.currently}{" "}
          <Tooltip>
            <TooltipTrigger
              render={
                <span className="text-brand decoration-brand/25 font-medium underline decoration-dotted underline-offset-4">
                  {t.about.role}
                </span>
              }
            />
            <TooltipContent sideOffset={8}>
              {t.about.jobTooltip} {t.about.company}
            </TooltipContent>
          </Tooltip>{" "}
          {t.about.stack} {t.about.learning}
        </p>
        <p>
          {t.about.nowBefore}{" "}
          <Link href={pagePath(locale, "/now")} className={linkStyles}>
            {t.about.nowLink}
          </Link>
          .
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <AskAiMenu locale={locale} className={quietActionStyles} />
        <ResumeButton locale={locale} className={quietActionStyles} />
        <LanguageMenu locale={locale} className={quietActionStyles} />
      </div>

      <ul className="text-ink-muted flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
        {aaimeraud.socials.map((social) => (
          <li key={social.label}>
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={
                      social.type === LinkType.email
                        ? `mailto:${social.url}`
                        : social.url
                    }
                    className="group/social hover:text-brand inline-flex items-center gap-0.5 transition-colors"
                  >
                    {social.name}
                    <ArrowUpRight
                      className="size-3 opacity-50 transition-[opacity,translate] group-hover/social:translate-x-px group-hover/social:-translate-y-px group-hover/social:opacity-100"
                      aria-hidden
                    />
                  </a>
                }
              />
              <TooltipContent sideOffset={8}>
                {t.socials[social.label]}
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default About;
