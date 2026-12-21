import {
  GitHubActions,
  Go,
  NextJs,
  OpenSource,
  Php,
  ReactLogo,
  Rust,
  TailwindCss,
  Tauri,
} from "@/components/icons/tech";
import { Github } from "@/components/icons/github";
import {
  ClaudeLogo,
  CppLogo,
  Css3Logo,
  JavaLogo,
  DockerLogo,
  FigmaLogo,
  GitLogo,
  Html5Logo,
  JavaScriptLogo,
  LinuxLogo,
  N8nLogo,
  PayloadLogo,
  PostgresLogo,
  PythonLogo,
  SupabaseLogo,
  TypeScriptLogo,
  WordPressLogo,
} from "@/components/icons/skill-logos";
import { projectTags } from "@/lib/types/projects.types";
import { Bot, Database, FileText, GitPullRequest, Palette } from "lucide-react";
import type { ComponentType } from "react";

/** The labelled rows of the project panel, in display order. */
export const tagGroups = ["stack", "domains"] as const;

type TagStyle = {
  /** "stack" for a technology, "domains" for a kind of work */
  group: (typeof tagGroups)[number];
  Icon: ComponentType<{ className?: string }>;
  /** Any CSS colour. TechTag derives the background and a readable text from it. */
  color: string;
};

/** Work in progress is a status, shown apart from the tags. */
export type GroupedTag = Exclude<projectTags, projectTags.wip>;

/** For brands whose own colour is black or white: follows the light and dark ink. */
const NEUTRAL = "var(--ink)";

/** Group, icon and colour of every project tag. To add or change a tag, edit one line. */
export const tagStyles: Record<GroupedTag, TagStyle> = {
  // Brands: official logo and colour (https://simpleicons.org)
  [projectTags.next]: { group: "stack", Icon: NextJs, color: NEUTRAL },
  [projectTags.react]: { group: "stack", Icon: ReactLogo, color: "#61DAFB" },
  [projectTags.tailwind]: {
    group: "stack",
    Icon: TailwindCss,
    color: "#06B6D4",
  },
  [projectTags.rust]: { group: "stack", Icon: Rust, color: NEUTRAL },
  [projectTags.go]: { group: "stack", Icon: Go, color: "#00ADD8" },
  [projectTags.githubActions]: {
    group: "stack",
    Icon: GitHubActions,
    color: "#2088FF",
  },
  [projectTags.openSource]: {
    group: "domains",
    Icon: OpenSource,
    color: "#3DA639",
  },
  [projectTags.php]: { group: "stack", Icon: Php, color: "#777BB4" },
  [projectTags.tauri]: { group: "stack", Icon: Tauri, color: "#24C8D8" },
  // Not brands: our own choice
  [projectTags.uiUx]: { group: "domains", Icon: Palette, color: "#E0608A" },
  [projectTags.agentic]: { group: "domains", Icon: Bot, color: "#E5A030" },
  [projectTags.content]: { group: "domains", Icon: FileText, color: "#A9714B" },
  [projectTags.contribution]: {
    group: "domains",
    Icon: GitPullRequest,
    color: "#E0703A",
  },
};

/** What a tag looks like: its colour and, when there is one, its logo. */
export type TagLook = {
  Icon?: ComponentType<{ className?: string }>;
  /** Any CSS colour, see TagStyle.color */
  color: string;
  /**
   * Darker colour for the light paper, when `color` is too pale there.
   * Only the CV logo line uses it; the dark theme keeps `color`.
   */
  lightColor?: string;
};

/**
 * Skills shown as tags on /cv, keyed by the name written in lib/data/cv.data.ts.
 * Logos and brand colours where they exist, neutral otherwise (see skillLook).
 */
export const skillStyles: Record<string, TagLook> = {
  TypeScript: { Icon: TypeScriptLogo, color: "#3178C6" },
  JavaScript: { Icon: JavaScriptLogo, color: "#F7DF1E" },
  HTML: { Icon: Html5Logo, color: "#E34F26" },
  CSS: { Icon: Css3Logo, color: "#1572B6" },
  PHP: { Icon: Php, color: "#777BB4" },
  Java: { Icon: JavaLogo, color: "#5382A1" },
  "C++": { Icon: CppLogo, color: "#00599C" },
  SQL: { Icon: Database, color: NEUTRAL },
  Rust: { Icon: Rust, color: "#CE422B" },
  Go: { Icon: Go, color: "#00ADD8" },
  Python: { Icon: PythonLogo, color: "#3776AB" },
  React: { Icon: ReactLogo, color: "#61DAFB", lightColor: "#148AA3" },
  "Next.js": { Icon: NextJs, color: NEUTRAL },
  TailwindCSS: { Icon: TailwindCss, color: "#06B6D4" },
  PostgreSQL: { Icon: PostgresLogo, color: "#4169E1" },
  Supabase: { Icon: SupabaseLogo, color: "#3FCF8E" },
  Docker: { Icon: DockerLogo, color: "#2496ED" },
  Git: { Icon: GitLogo, color: "#F05032" },
  GitHub: { Icon: Github, color: NEUTRAL },
  Linux: { Icon: LinuxLogo, color: "#FCC624", lightColor: "#B07800" },
  Figma: { Icon: FigmaLogo, color: "#F24E1E" },
  WordPress: { Icon: WordPressLogo, color: "#21759B" },
  PayloadCMS: { Icon: PayloadLogo, color: NEUTRAL },
  N8N: { Icon: N8nLogo, color: "#EA4B71" },
  "Agentic development (Claude Code, Conductor)": {
    Icon: ClaudeLogo,
    color: "#D97757",
  },
  "Développement agentique (Claude Code, Conductor)": {
    Icon: ClaudeLogo,
    color: "#D97757",
  },
};

/** Look of a skill without a brand colour or logo of its own. */
const neutralLook: TagLook = { color: NEUTRAL };

export const skillLook = (name: string): TagLook =>
  skillStyles[name] ?? neutralLook;
