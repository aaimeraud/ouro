import { createLink, LinkType } from "lib/types/links.types";

import { projects } from "./projects.data";
import { socials } from "./socials.data";

/** Informations related to me */
export const aaimeraud = {
  projects,
  socials,
  profile: {
    portrait: "/images/portrait.png",
    // Shown in turn on the home page; the first one is the still photo for reduced motion
    portraitFrames: [
      "/images/profile/portrait-01.webp",
      "/images/profile/portrait-02.webp",
      "/images/profile/portrait-03.webp",
      "/images/profile/portrait-04.webp",
      "/images/profile/portrait-05.webp",
    ],
    username: "aaimeraud",
    fname: "Daniel",
    lname: "Fortuné",
    status: {
      studies: {
        level: "Bachelor 3",
        link: createLink({
          label: ".decode",
          url: "https://ecole-decode.fr",
          type: LinkType.external,
        }),
      },
    },
  },
};
