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
    <footer className="rule-top flex flex-col gap-4 pt-6 pb-24 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <small className="text-ink-muted max-w-sm text-xs leading-relaxed">
        {t.footer.nohelloBefore}{" "}
        <a
          href="https://nohello.net"
          className="decoration-ink-muted/40 hover:text-brand underline underline-offset-2 transition-colors"
        >
          nohello.net
        </a>
        {t.footer.nohelloAfter}
      </small>

      <div className="text-ink-muted flex shrink-0 items-center gap-3 font-mono text-[11px]">
        <span className="inline-flex items-center gap-1.5">
          <span className="relative flex size-1.5" aria-hidden>
            <span className="bg-info absolute inset-0 animate-ping rounded-full opacity-40 [animation-duration:2.4s]" />
            <span className="bg-info relative size-1.5 rounded-full" />
          </span>
          {t.footer.localTime} <LocalClock />
        </span>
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
    </footer>
  );
};

export default Footer;
