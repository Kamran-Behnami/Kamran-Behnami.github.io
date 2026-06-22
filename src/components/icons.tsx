import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiRedux,
  SiTailwindcss,
  SiSass,
  SiBootstrap,
  SiVite,
  SiFigma,
  SiGit,
  SiGithub,
  SiDribbble,
  SiBehance,
  SiCodepen,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export type SkillIcon = {
  Icon?: IconType;
  /** Letter-badge fallback for brands without an available icon (Adobe tools). */
  label?: string;
  color: string;
};

/** Brand colors so each tech badge reads at a glance. */
export const skillIcons: Record<string, SkillIcon> = {
  html: { Icon: SiHtml5, color: "#E34F26" },
  css: { Icon: SiCss, color: "#1572B6" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  react: { Icon: SiReact, color: "#61DAFB" },
  nextjs: { Icon: SiNextdotjs, color: "#FFFFFF" },
  vue: { Icon: SiVuedotjs, color: "#4FC08D" },
  redux: { Icon: SiRedux, color: "#764ABC" },
  tailwind: { Icon: SiTailwindcss, color: "#38BDF8" },
  sass: { Icon: SiSass, color: "#CC6699" },
  bootstrap: { Icon: SiBootstrap, color: "#7952B3" },
  vite: { Icon: SiVite, color: "#646CFF" },
  figma: { Icon: SiFigma, color: "#F24E1E" },
  photoshop: { label: "Ps", color: "#31A8FF" },
  xd: { label: "Xd", color: "#FF61F6" },
  git: { Icon: SiGit, color: "#F05032" },
};

export const socialIcons: Record<string, IconType> = {
  github: SiGithub,
  linkedin: FaLinkedin,
  email: HiOutlineMail,
  dribbble: SiDribbble,
  behance: SiBehance,
  codepen: SiCodepen,
};
