import { SITE_URL } from "../site";
import { createLink, LinkType } from "../types/links.types";
import {
  createProject,
  Project,
  projectTags as tag,
  projectTypes as type,
} from "../types/projects.types";

export const projects: Project[] = [
  createProject({
    slug: "gua",
    name: "gua",
    type: type.cli,
    tags: [tag.go, tag.openSource, tag.wip],
    repo: createLink({
      url: "https://github.com/aaimeraud/gua",
      label: "gua",
      type: LinkType.external,
    }),
    year: "2026",
  }),
  createProject({
    slug: "skills",
    name: "skills",
    type: type.collection,
    tags: [tag.openSource, tag.githubActions, tag.wip],
    website: createLink({
      url: "https://www.skills.sh/aaimeraud/skills",
      label: "skills.sh",
      type: LinkType.external,
    }),
    repo: createLink({
      url: "https://github.com/aaimeraud/skills",
      label: "skills",
      type: LinkType.external,
    }),
    year: "2026",
  }),
  createProject({
    slug: "spacejo",
    previewImage: "/images/projects/spacejo.webp",
    name: "spacejo",
    type: type.game,
    tags: [tag.react, tag.uiUx, tag.openSource, tag.rust, tag.agentic],
    repo: createLink({
      url: "https://github.com/aaimeraud/spacejo",
      label: "SpaceJo",
      type: LinkType.external,
    }),
    website: createLink({
      url: "https://spacejo.aaimeraud.me",
      label: "SpaceJo",
      type: LinkType.external,
    }),
    year: "2026",
  }),
  createProject({
    slug: "aarshi",
    previewImage: "/images/projects/aarshi.webp",
    name: "aarshi",
    type: type.cli,
    tags: [tag.openSource, tag.rust, tag.agentic],
    website: createLink({
      url: "https://aarshi.aaimeraud.me",
      label: "aarshi docs",
      type: LinkType.external,
    }),
    repo: createLink({
      url: "https://github.com/aaimeraud/aarshi",
      label: "aarshi",
      type: LinkType.external,
    }),
    year: "2026",
  }),
  createProject({
    slug: "ouro",
    name: "ouro(boros)",
    type: type.website,
    tags: [tag.next, tag.react, tag.uiUx],
    website: createLink({
      url: SITE_URL,
      label: "aaimeraud.me",
      type: LinkType.external,
    }),
    repo: createLink({
      url: "https://github.com/aaimeraud/ouro",
      label: "aaimeraud",
      type: LinkType.internal,
    }),
    year: "2026",
  }),
  createProject({
    slug: "rrss",
    previewImage: "/images/projects/rrss.webp",
    name: "rrss",
    type: type.website,
    tags: [tag.next, tag.react, tag.tailwind],
    website: createLink({
      url: "https://feed.fortunedaniel.com",
      label: "feed.com",
      type: LinkType.external,
    }),
    repo: createLink({
      url: "https://github.com/aaimeraud/feed.com",
      label: "rrss",
      type: LinkType.external,
    }),
    year: "2026",
  }),
];
