/*
 * TEMPORARY: full homepage with one of the three footer options. Noindex.
 * Remove before merging PR #74 (see views/footer-preview).
 */
import PageShell from "@/components/custom/PageShell";
import FooterPreview, {
  type FooterVariant,
} from "@/views/footer-preview/footer-variants";
import About from "@/views/homepage/sections/about.section";
import Activity from "@/views/homepage/sections/activity.section";
import Faq from "@/views/homepage/sections/faq.section";
import Profile from "@/views/homepage/sections/profile.section";
import Projects from "@/views/homepage/sections/projects.section";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const variants: FooterVariant[] = ["a", "b", "c"];

export const dynamicParams = false;

export function generateStaticParams() {
  return variants.map((variant) => ({ variant }));
}

export const metadata: Metadata = {
  title: "Footer preview",
  robots: { index: false, follow: false },
};

export default async function FooterPreviewPage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  if (!variants.includes(variant as FooterVariant)) notFound();

  return (
    <PageShell>
      <Profile locale="en" />
      <About locale="en" />
      <Activity locale="en" />
      <Projects locale="en" />
      <Faq locale="en" />
      <FooterPreview variant={variant as FooterVariant} />
    </PageShell>
  );
}
