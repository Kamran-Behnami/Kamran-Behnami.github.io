/**
 * Single source of truth for portfolio content.
 * Edit values here — every section reads from this file.
 */

export const site = {
  name: "Kamran Behnami",
  firstName: "Kamran",
  roles: ["Front-End Developer", "Web Designer", "Product Manager"],
  location: "Shiraz, Iran",
  email: "k.behnami2079@gmail.com",
  availability: "Open to front-end roles & freelance",

  // Rotating lines under the hero name (from the README typing banner).
  typing: [
    "I craft delightful web interfaces",
    "Designs → pixel-perfect, accessible UIs",
    "React ✦ Next.js ✦ TypeScript ✦ Tailwind",
  ],

  intro:
    "I'm a front-end developer and web designer who loves turning ideas and Figma files into clean, responsive, and pixel-perfect interfaces. I care about the details — smooth interactions, thoughtful layouts, accessibility, and fast, polished products that feel great to use.",

  highlights: [
    "Design-minded developer — I live where design meets code",
    "Focused on performance, accessibility & clean UI",
    "Building design systems and reusable components",
    "Always learning new tools and pushing my craft",
  ],
} as const;

/** "What I Bring" cards. */
export const strengths = [
  {
    icon: "ui",
    title: "UI Development",
    description:
      "Responsive, accessible interfaces with React & Next.js — built component-first.",
  },
  {
    icon: "design",
    title: "Web Design",
    description:
      "Figma → pixel-perfect UIs, design systems, and interactive prototypes.",
  },
  {
    icon: "product",
    title: "Product Thinking",
    description:
      "User-focused features, clear roadmaps, and shipping the right thing.",
  },
  {
    icon: "motion",
    title: "Polish & Motion",
    description:
      "Micro-interactions, smooth transitions, and the little details that delight.",
  },
] as const;

/** Tech stack grouped exactly like the README. `icon` maps to react-icons keys. */
export const skillGroups = [
  {
    label: "Languages & Frameworks",
    items: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Vue", icon: "vue" },
      { name: "Redux", icon: "redux" },
    ],
  },
  {
    label: "Styling & Tools",
    items: [
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Sass", icon: "sass" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Vite", icon: "vite" },
      { name: "Figma", icon: "figma" },
      { name: "Photoshop", icon: "photoshop" },
      { name: "Adobe XD", icon: "xd" },
      { name: "Git", icon: "git" },
    ],
  },
] as const;

/**
 * Selected work.
 * 👉 Replace these placeholders with your real projects:
 *    - title, description, the tags, and the `demo` / `code` URLs.
 *    - Add a screenshot to /public/projects and set `image: "/projects/your-shot.png"`.
 */
export const projects = [
  {
    title: "Project One",
    description:
      "A short line about the UI / what it does. Swap this for a real project — what you built, the problem it solves, and the impact.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "",
    demo: "#",
    code: "#",
    featured: true,
  },
  {
    title: "Project Two",
    description:
      "A short line about the design / experience. Describe the design system, interactions, or the Figma-to-code workflow.",
    tags: ["React", "Figma", "Framer Motion"],
    image: "",
    demo: "#",
    code: "#",
    featured: false,
  },
  {
    title: "Project Three",
    description:
      "A short line about the build. Mention performance, accessibility, or any tricky engineering you're proud of.",
    tags: ["Vue", "Sass", "Vite"],
    image: "",
    demo: "#",
    code: "#",
    featured: false,
  },
] as const;

/**
 * Social / contact links.
 * `enabled: false` hides a link until you add a real URL.
 */
export const socials = [
  {
    name: "GitHub",
    icon: "github",
    url: "https://github.com/Kamran-Behnami",
    enabled: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/kamran-behnami-aa95363b1",
    enabled: true,
  },
  {
    name: "Email",
    icon: "email",
    url: "mailto:k.behnami2079@gmail.com",
    enabled: true,
  },
  { name: "Dribbble", icon: "dribbble", url: "#", enabled: false },
  { name: "Behance", icon: "behance", url: "#", enabled: false },
  { name: "CodePen", icon: "codepen", url: "#", enabled: false },
] as const;

export type SkillGroup = (typeof skillGroups)[number];
export type Project = (typeof projects)[number];
export type Social = (typeof socials)[number];
