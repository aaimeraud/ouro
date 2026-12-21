/** One "|"-separated part of a skills line, such as "learning: Rust, Go". */
export type SkillPart = {
  /** Text before the colon, colon included, e.g. "learning:". Absent when the part has none. */
  qualifier?: string;
  /** One entry per skill, ready to show as a tag */
  skills: string[];
};

/**
 * Splits a skills line such as "TypeScript, JavaScript | learning: Rust, Go"
 * into parts. The text itself is not changed, only cut up.
 */
export const parseSkillItems = (text: string): SkillPart[] =>
  text.split(" | ").map((part) => {
    const colon = part.indexOf(":");
    if (colon === -1) return { skills: splitSkills(part) };

    return {
      qualifier: part.slice(0, colon + 1).trim(),
      skills: splitSkills(part.slice(colon + 1)),
    };
  });

/**
 * Splits on the commas that are not inside brackets, so that
 * "Claude Code (A, B)" stays one skill.
 */
const splitSkills = (list: string): string[] => {
  const skills: string[] = [];
  let depth = 0;
  let current = "";

  for (const char of list) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;

    if (char === "," && depth === 0) {
      skills.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  skills.push(current.trim());

  return skills.filter((skill) => skill.length > 0);
};
