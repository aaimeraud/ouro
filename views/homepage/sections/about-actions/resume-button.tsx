import ActionButton from "@/components/custom/ActionButton";
import { getDictionary } from "@/lib/i18n";
import { pagePath, type Locale } from "@/lib/i18n/config";
import { FileText } from "lucide-react";
import Link from "next/link";

/** Link to the /cv page (which offers the PDF), looking like the other action buttons. */
export function ResumeButton({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <ActionButton
      variant="quiet"
      nativeButton={false}
      render={<Link href={pagePath(locale, "/cv")} />}
    >
      {/* Icon + short label on mobile, full label from md on */}
      <FileText className="md:hidden" />
      <span className="md:hidden">{t.ai.resumeShort}</span>
      <span className="hidden md:inline">{t.ai.resume}</span>
    </ActionButton>
  );
}
