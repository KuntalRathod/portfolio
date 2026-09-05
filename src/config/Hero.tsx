import { GithubIcon } from "@/components/svgs/GitHub";
import { TwitterIcon } from "@/components/svgs/Twitter";
import { LinkedinIcon } from "@/components/svgs/Linkdedin";
import { AtSignIcon } from "@/components/svgs/Mail";

export const HeroConfig = {
  badge: "/assets/india-badge.png",
  socialsData: [
    {
      icon: <GithubIcon />,
      url: "https://github.com/KuntalRathod",
      name: "GitHub",
      previewImage: "/Socials/GitHub.png",
      previewLabel: "github.com",
    },
    {
      icon: <TwitterIcon />,
      url: "https://x.com/kuntalrathod77",
      name: "Twitter",
      previewImage: "/Socials/X.png",
      previewLabel: "x.com",
    },
    {
      icon: <LinkedinIcon />,
      url: "https://www.linkedin.com/in/kuntalrathod/",
      name: "Linkedin",
      previewImage: "/Socials/Linkedin.png",
      previewLabel: "linkedin.com",
    },
    {
      icon: <AtSignIcon />,
      url: "mailto:kuntalrathod77@gmail.com",
      name: "Email",
      emailDisplay: "kuntalrathod77@gmail.com",
      previewLabel: "gmail.com",
    },
  ],
};
