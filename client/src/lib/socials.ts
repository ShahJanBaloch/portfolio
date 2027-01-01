import { Github, Linkedin, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/ShahJanBaloch",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shah-jan44/",
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923221636023",
    icon: MessageCircle,
  },
];