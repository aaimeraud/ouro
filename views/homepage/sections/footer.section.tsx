import LocalClock from "@/components/custom/home/LocalClock";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { getLatestCommitSha } from "@/lib/github";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { LinkType } from "@/lib/types/links.types";
import { GITHUB_BRANCH, GITHUB_REPO } from "@/lib/site";

type FooterProps = {
  locale: Locale;
};

const Footer = async ({ locale }: FooterProps) => {
  const t = getDictionary(locale);
  const sha = await getLatestCommitSha();
  const shortSha = sha?.slice(0, 7);

  return (
    <footer className="rule-top flex min-h-40 flex-col items-center justify-center gap-6 py-12 text-center sm:py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <ul className="text-ink-muted flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-xs">
          {aaimeraud.socials.map((social) => (
            <li key={social.label}>
              <a
                href={
                  social.type === LinkType.email
                    ? `mailto:${social.url}`
                    : social.url
                }
                className="hover:text-brand transition-colors"
                target={social.type === LinkType.email ? undefined : "_blank"}
                rel={
                  social.type === LinkType.email
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                {social.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="text-ink-muted flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex size-1.5" aria-hidden>
              {/* Looping ping: a live-status hint, so it stops under reduced motion (the dot stays) */}
              <span className="bg-info absolute inset-0 rounded-full opacity-40 [animation-duration:2.4s] motion-safe:animate-ping" />
              <span className="bg-info relative size-1.5 rounded-full" />
            </span>
            {t.footer.localTime} · <LocalClock />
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
      </div>
    </footer>
  );
};

export default Footer;
