import PageControls from "@/components/custom/PageControls";
import RotatingPortrait from "@/components/custom/home/RotatingPortrait";
import StatusChip from "@/components/custom/StatusChip";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

type ProfileProps = {
  locale: Locale;
};

const Profile = ({ locale }: ProfileProps) => {
  const t = getDictionary(locale);
  const { profile } = aaimeraud;

  return (
    // On phones the photo sits above the text (column), and from sm up it sits beside it (row).
    // From sm up the photo and text share the same vertical centre
    // The photo starts below the controls, so the text keeps the full width
    <section className="relative flex flex-col items-start gap-4 pt-24 pb-8 sm:flex-row sm:items-center sm:pt-14">
      {/* top-10 is the padding above the /now and /cv nav: same spot on every page */}
      <div className="absolute top-10 right-0">
        <PageControls locale={locale} />
      </div>

      <Tooltip>
        <TooltipTrigger
          render={
            // sm:h-auto + sm:self-stretch: from sm up the photo spans the height of the text block, and object-cover keeps the photo's ratio
            <div className="page-enter ring-line size-16 shrink-0 overflow-hidden rounded-xl ring-1 sm:h-auto sm:self-stretch">
              <RotatingPortrait
                sources={profile.portraitFrames}
                alt={`${t.profile.portraitAlt} ${profile.fname} ${profile.lname}`}
                size={128}
              />
            </div>
          }
        />
        <TooltipContent side="right" sideOffset={10}>
          {t.profile.portraitTooltip}
        </TooltipContent>
      </Tooltip>

      {/* self-stretch: on phones the text takes the full width under the photo */}
      <div className="page-enter flex min-w-0 flex-col gap-1.5 self-stretch sm:flex-1 sm:self-auto">
        {/* The real name sits beside the handle, and wraps under it when space runs out */}
        <div className="flex flex-wrap items-baseline gap-x-2">
          <Tooltip>
            <TooltipTrigger
              render={
                // text-box: the box starts at the capital letters, so the top of the name lines up with the top of the photo
                <h1 className="text-brand w-fit text-[22px] leading-tight font-semibold tracking-tight [text-box:trim-start_cap]">
                  {profile.username}
                </h1>
              }
            />
            <TooltipContent side="right" sideOffset={10}>
              {t.profile.nameTooltip}{" "}
              <span className="font-bold">{profile.fname}</span>
            </TooltipContent>
          </Tooltip>
          <span className="text-ink-muted text-sm">
            {profile.fname} {profile.lname}
          </span>
        </div>
        <p className="text-ink-muted text-sm">{t.profile.jobTitle} · Paris</p>
        <StatusChip as="p" className="mt-1">
          {t.profile.openTo}
        </StatusChip>
      </div>
    </section>
  );
};

export default Profile;
