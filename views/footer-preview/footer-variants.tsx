/*
 * TEMPORARY: three footer options shown on /footer-preview/{a,b,c} for Daniel to choose.
 * Remove this file, and app/(en)/footer-preview, before merging PR #74.
 */
import LocalClock from "@/components/custom/home/LocalClock";
import { getLatestCommitSha } from "@/lib/github";
import { GITHUB_BRANCH, GITHUB_REPO } from "@/lib/site";
import type { CSSProperties } from "react";

export type FooterVariant = "a" | "b" | "c";

const flowerMask = (src: string): CSSProperties => ({
  maskImage: `url(${src})`,
  WebkitMaskImage: `url(${src})`,
  maskSize: "contain",
  WebkitMaskSize: "contain",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "bottom",
  WebkitMaskPosition: "bottom",
});

const ORCHID = "/images/footer/orchid.webp";
const STEM = "/images/footer/lily-stem.webp";
const BLOOM = "/images/footer/lily-bloom.webp";

const links = [
  { name: "Twitter", href: "https://x.com/mlvr004/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/danielfortun%C3%A9/" },
  { name: "Email", href: "mailto:danielfortune.pro@proton.me" },
  { name: "GitHub", href: "https://github.com/aaimeraud" },
];

const linkClass = "hover:text-brand transition-colors";

const Clock = () => (
  <span className="text-ink-muted inline-flex items-center gap-1.5 font-mono text-[11px]">
    <span className="bg-heat size-1.5 rounded-full" aria-hidden />
    Paris · <LocalClock />
  </span>
);

const CommitLink = ({ sha }: { sha: string | null }) =>
  sha ? (
    <a
      className="text-ink-muted hover:text-brand font-mono text-[11px] transition-colors"
      href={`https://github.com/${GITHUB_REPO}/commit/${sha}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {GITHUB_BRANCH}@{sha.slice(0, 7)}
    </a>
  ) : null;

const Label = ({ variant }: { variant: FooterVariant }) => (
  <p className="text-ink-muted font-mono text-[10px] tracking-wide uppercase">
    Preview · variant {variant.toUpperCase()}
  </p>
);

/** A: thin strip, flowers in the far corners, one line of links. */
const FooterA = ({ sha }: { sha: string | null }) => (
  <footer className="rule-top flex flex-col gap-3 pt-6 pb-24">
    <Label variant="a" />
    <div className="relative flex min-h-28 flex-col items-center justify-center gap-2 px-20 py-4 text-center">
      <div
        aria-hidden
        className="motion-safe:animate-footer-sway bg-brand absolute bottom-0 left-0 aspect-square w-16 origin-bottom sm:w-24"
        style={
          {
            ...flowerMask(ORCHID),
            "--sway-duration": "11s",
            "--sway-delay": "0s",
          } as CSSProperties
        }
      />
      <div
        aria-hidden
        className="motion-safe:animate-footer-sway bg-brand absolute right-0 bottom-0 aspect-square w-16 origin-bottom sm:w-24"
        style={
          {
            ...flowerMask(BLOOM),
            "--sway-duration": "9s",
            "--sway-delay": "-2s",
          } as CSSProperties
        }
      />
      <nav className="text-ink flex flex-wrap justify-center gap-x-3 gap-y-1 text-[12px]">
        {links.map((link) => (
          <a key={link.name} className={linkClass} href={link.href}>
            {link.name}
          </a>
        ))}
      </nav>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Clock />
        <CommitLink sha={sha} />
      </div>
    </div>
  </footer>
);

/** B: two columns, short intro on one side, links on the other, one small flower group. */
const FooterB = ({ sha }: { sha: string | null }) => (
  <footer className="rule-top flex flex-col gap-4 pt-6 pb-24">
    <Label variant="b" />
    <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-ink text-[14px] leading-relaxed">
          Daniel Fortuné, in Paris. Projects, CV and notes.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Clock />
          <CommitLink sha={sha} />
        </div>
      </div>
      <nav className="text-ink grid grid-cols-2 gap-x-6 gap-y-2 justify-self-start text-[12px] sm:justify-self-end">
        {links.map((link) => (
          <a key={link.name} className={linkClass} href={link.href}>
            {link.name}
          </a>
        ))}
      </nav>
    </div>
    {/* The flower group has its own row: it never sits behind the text */}
    <div aria-hidden className="relative h-20 w-full">
      <div
        className="bg-brand absolute right-0 bottom-0 aspect-square w-16"
        style={flowerMask(BLOOM)}
      />
      <div
        className="bg-brand absolute right-16 bottom-0 aspect-square w-14"
        style={flowerMask(STEM)}
      />
      <div
        className="bg-brand absolute right-28 bottom-0 aspect-square w-12"
        style={flowerMask(ORCHID)}
      />
    </div>
  </footer>
);

/** C: quiet. One row of flowers as the top border, everything else centred and small. */
const FooterC = ({ sha }: { sha: string | null }) => (
  <footer className="flex flex-col gap-3 pt-0 pb-24">
    <Label variant="c" />
    <div
      aria-hidden
      className="bg-brand h-8 w-full opacity-80"
      style={{
        ...flowerMask(ORCHID),
        maskRepeat: "space",
        WebkitMaskRepeat: "space",
        maskSize: "auto 100%",
        WebkitMaskSize: "auto 100%",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
    <div className="border-line flex flex-col items-center gap-3 border-t pt-4 text-center">
      <nav className="text-ink flex flex-wrap justify-center gap-x-3 gap-y-1 text-[12px]">
        {links.map((link) => (
          <a key={link.name} className={linkClass} href={link.href}>
            {link.name}
          </a>
        ))}
      </nav>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Clock />
        <CommitLink sha={sha} />
      </div>
    </div>
  </footer>
);

/** Server component: loads the commit once and renders the chosen variant. */
const FooterPreview = async ({ variant }: { variant: FooterVariant }) => {
  const sha = await getLatestCommitSha();
  if (variant === "a") return <FooterA sha={sha} />;
  if (variant === "b") return <FooterB sha={sha} />;
  return <FooterC sha={sha} />;
};

export default FooterPreview;
