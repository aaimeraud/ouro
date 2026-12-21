import TechTag from "@/components/custom/TechTag";
import { skillLook } from "@/components/custom/tag-styles";
import { parseSkillItems } from "@/lib/skills";

/**
 * One skills line shown as tags, in the same style as the project tags.
 * "learning: Rust, Go" becomes a small label followed by its tags.
 */
export default function SkillTags({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-2">
      {parseSkillItems(text).map((part, index) => (
        <div key={index} className="flex flex-wrap items-center gap-1.5">
          {part.qualifier && (
            <span className="text-ink-muted font-mono text-xs">
              {part.qualifier}
            </span>
          )}
          {part.skills.map((skill) => {
            const { color, Icon } = skillLook(skill);
            return (
              <TechTag key={skill} label={skill} color={color} Icon={Icon} />
            );
          })}
        </div>
      ))}
    </div>
  );
}
