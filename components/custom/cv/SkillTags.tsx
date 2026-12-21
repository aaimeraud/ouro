import { skillLook } from "@/components/custom/tag-styles";
import { parseSkillItems } from "@/lib/skills";
import { Fragment, type CSSProperties } from "react";

/**
 * One skills line as a single row that wraps when needed: each skill is its logo
 * in the brand colour, then its name, and skills are separated by a dot.
 * A qualifier such as "learning:" stays as small muted text before its skills.
 */
export default function SkillTags({ text }: { text: string }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-1 gap-y-1.5 leading-relaxed">
      {parseSkillItems(text).map((part, partIndex) => (
        <Fragment key={partIndex}>
          {partIndex > 0 && <Dot />}
          {part.qualifier && (
            <span className="text-ink-muted font-mono text-xs">
              {part.qualifier}
            </span>
          )}
          {part.skills.map((skill, skillIndex) => (
            <Fragment key={skill}>
              {skillIndex > 0 && <Dot />}
              <SkillItem name={skill} />
            </Fragment>
          ))}
        </Fragment>
      ))}
    </p>
  );
}

const Dot = () => (
  <span aria-hidden className="text-ink-muted mx-0.5">
    ·
  </span>
);

/**
 * Logo and name. The logo takes the brand colour; on the light paper it may be
 * a darker shade of it (lightColor). Neutral skills follow the ink.
 */
const SkillItem = ({ name }: { name: string }) => {
  const { Icon, color, lightColor } = skillLook(name);
  const colours = {
    "--logo-light": lightColor ?? color,
    "--logo-dark": color,
  } as CSSProperties;

  return (
    <span className="inline-flex items-center gap-1.5">
      {Icon && (
        <span
          style={colours}
          className="inline-flex text-(--logo-light) dark:text-(--logo-dark)"
        >
          <Icon className="size-4 shrink-0" />
        </span>
      )}
      <span>{name}</span>
    </span>
  );
};
