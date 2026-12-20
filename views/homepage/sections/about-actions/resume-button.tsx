import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n";
import { pagePath, type Locale } from "@/lib/i18n/config";
import { cn } from "cn";
import { FileText } from "lucide-react";
import Link from "next/link";
import { actionButtonStyles } from "./styles";

/** Link to the /cv page (which offers the PDF), styled like the other action buttons. */
export function ResumeButton({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const t = getDictionary(locale);

  return (
    <Button
      className={cn(actionButtonStyles, className)}
      size={"default"}
      nativeButton={false}
      render={<Link href={pagePath(locale, "/cv")} />}
    >
      {/* Icon + short label on mobile, full label from md on */}
      <FileText className="md:hidden" />
      <span className="md:hidden">{t.ai.resumeShort}</span>
      <span className="hidden md:inline">{t.ai.resume}</span>
    </Button>
  );
}
