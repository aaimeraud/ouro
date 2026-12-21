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
import { projectTags } from "@/lib/types/projects.types";
import { Bot, FileText, GitPullRequest, Palette } from "lucide-react";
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
