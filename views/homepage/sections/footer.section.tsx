import FooterFlowers from "@/components/custom/home/FooterFlowers";
import LocalClock from "@/components/custom/home/LocalClock";
import { getLatestCommitSha } from "@/lib/github";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { GITHUB_BRANCH, GITHUB_REPO } from "@/lib/site";

type FooterProps = {
  locale: Locale;
};

const Footer = async ({ locale }: FooterProps) => {
  const t = getDictionary(locale);
  const sha = await getLatestCommitSha();
  const shortSha = sha?.slice(0, 7);

  return (
    <footer className="rule-top flex flex-col gap-8 pt-10 pb-24 sm:gap-12 sm:pt-14">
      {/* Big brand wordmark. whitespace-nowrap + clamp() keep it on one line from 375px up */}
      <p className="text-brand font-sans text-[clamp(2.5rem,12vw,6rem)] leading-[0.85] tracking-tight whitespace-nowrap select-none">
        AAIMERAUD
      </p>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <span className="text-ink-muted inline-flex items-center gap-1.5 font-mono text-[11px]">
          <span className="relative flex size-1.5" aria-hidden>
            <span className="bg-info absolute inset-0 animate-ping rounded-full opacity-40 [animation-duration:2.4s]" />
            <span className="bg-info relative size-1.5 rounded-full" />
          </span>
          {t.footer.localTime} · <LocalClock />
        </span>

        <div className="text-ink-muted flex shrink-0 items-center gap-3 font-mono text-[11px]">
          {sha && shortSha ? (
            <a
              className="hover:text-brand transition-colors"
              href={`https://github.com/${GITHUB_REPO}/commit/${sha}`}
              target="_blank"
              rel="noopener noreferrer"
              title={t.footer.commitTitle}
            >
              {GITHUB_BRANCH}@{shortSha}
            </a>
          ) : null}
        </div>
      </div>

      {/* Last, so the flowers sit under the text and never behind it */}
      <FooterFlowers />
    </footer>
  );
};

export default Footer;
