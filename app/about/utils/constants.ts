import { EmailIcon, GitHubIcon, InstagramIcon } from "@/app/components/icons";
import { fadeIn } from "@/app/utils/motion";

export const skills = ["JavaScript", "TypeScript", "Python", "Rust"];

export const contacts = [
  { label: "Email", href: "mailto:cloki0610@gmail.com", Icon: EmailIcon },
  { label: "GitHub", href: "https://github.com/cloki0610", Icon: GitHubIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com/cloki0610/",
    Icon: InstagramIcon,
  },
];

export const aboutAnimations = {
  title: fadeIn("down", "spring", 1, 2, 0),
  intro: fadeIn("right", "spring", 1, 2, 0),
  details: fadeIn("", "spring", 1.5, 2, 0),
  contact: fadeIn("", "spring", 2, 2, 0),
};
