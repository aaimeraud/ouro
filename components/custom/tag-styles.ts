import {
  GitHubActions,
  Go,
  NextJs,
  OpenSource,
  Php,
  ReactLogo,
  Rust,
  Tauri,
} from "@/components/icons/tech";
import { projectTags } from "@/lib/types/projects.types";
import { Bot, FileText, GitPullRequest, Palette } from "lucide-react";
import type { ComponentType } from "react";

type TagStyle = {
  Icon: ComponentType<{ className?: string }>;
  /** Any CSS colour. TechTag derives the background and a readable text from it. */
  color: string;
};

/** Work in progress is a status, shown apart from the stack. */
export type StackTag = Exclude<projectTags, projectTags.wip>;

/** For brands whose own colour is black or white: follows the light and dark ink. */
const NEUTRAL = "var(--ink)";

/** Icon and colour of every project tag. To change a tag, edit its line. */
export const tagStyles: Record<StackTag, TagStyle> = {
  // Brands: official logo and colour (https://simpleicons.org)
  [projectTags.next]: { Icon: NextJs, color: NEUTRAL },
  [projectTags.react]: { Icon: ReactLogo, color: "#61DAFB" },
  [projectTags.rust]: { Icon: Rust, color: NEUTRAL },
  [projectTags.go]: { Icon: Go, color: "#00ADD8" },
  [projectTags.githubActions]: { Icon: GitHubActions, color: "#2088FF" },
  [projectTags.openSource]: { Icon: OpenSource, color: "#3DA639" },
  [projectTags.php]: { Icon: Php, color: "#777BB4" },
  [projectTags.tauri]: { Icon: Tauri, color: "#24C8D8" },
  // Not brands: our own choice
  [projectTags.uiUx]: { Icon: Palette, color: "#E0608A" },
  [projectTags.agentic]: { Icon: Bot, color: "#E5A030" },
  [projectTags.content]: { Icon: FileText, color: "#A9714B" },
  [projectTags.contribution]: { Icon: GitPullRequest, color: "#E0703A" },
};
