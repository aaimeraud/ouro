import PageControls from "@/components/custom/PageControls";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import Image from "next/image";

type ProfileProps = {
  locale: Locale;
};

const Profile = ({ locale }: ProfileProps) => {
  const t = getDictionary(locale);
  const { profile } = aaimeraud;

  return (
    // On phones the photo starts below the controls, so the text keeps the full width
    <section className="relative flex items-start gap-4 pt-24 pb-8 sm:pt-14">
      {/* top-10 is the padding above the /now and /cv nav: same spot on every page */}
      <div className="absolute top-10 right-0">
        <PageControls locale={locale} />
      </div>

      <Tooltip>
        <TooltipTrigger
          render={
            <div className="ring-line size-16 shrink-0 overflow-hidden rounded-xl ring-1">
              <Image
                src={profile.portrait}
                alt={`${t.profile.portraitAlt} ${profile.username}`}
                width={128}
                height={128}
                loading="eager"
                className="size-full object-cover"
              />
            </div>
          }
        />
        <TooltipContent side="right" sideOffset={10}>
          {t.profile.portraitTooltip}
        </TooltipContent>
      </Tooltip>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-0.5">
        <Tooltip>
          <TooltipTrigger
            render={
              <h1 className="text-brand w-fit text-[22px] leading-tight font-semibold tracking-tight">
                {profile.username}
              </h1>
            }
          />
          <TooltipContent side="right" sideOffset={10}>
            {t.profile.nameTooltip}{" "}
            <span className="font-bold">{profile.fname}</span>
          </TooltipContent>
        </Tooltip>
        <p className="text-ink-muted text-sm">{t.profile.jobTitle} · Paris</p>
        <p className="bg-info/10 text-info mt-1 inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[11px]">
          <span className="bg-info size-1.5 rounded-full" aria-hidden />
          {t.profile.openTo}
        </p>
      </div>
    </section>
  );
};

export default Profile;
