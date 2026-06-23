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
  resume: "/projects/Kamran_Behnami_CV_2026.pdf",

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
 * Selected work — brand storefronts built & managed at OSKAR-UAE.
 * Cover screenshots live in /public/projects.
 */
export const projects = [
  {
    title: "Green Lion",
    description:
      "Consumer-electronics & lifestyle accessories brand — chargers, audio, power, and smart gadgets. I worked on the storefront front-end and web management: product pages, seasonal campaign sections, and a responsive, multi-language shop.",
    tags: ["Odoo", "JavaScript", "SCSS"],
    images: ["/projects/greenlion_01.jpg", "/projects/greenlion_02.jpg"],
    demo: "https://greenlion.net",
    code: "#",
    featured: true,
  },
  {
    title: "Porodo",
    description:
      "Premium mobile & lifestyle tech accessories, spanning a house of sub-brands and a distributor program. I built and maintained front-end components and merchandising layouts across a large, multi-category catalog.",
    tags: ["Odoo", "Bootstrap", "JavaScript"],
    images: [
      "/projects/porodo_01.jpg",
      "/projects/porodo_02.jpg",
      "/projects/porodo_03.jpg",
    ],
    demo: "https://porodo.net",
    code: "#",
    featured: false,
  },
  {
    title: "Powerology",
    description:
      "\"The Power Expert\" — power banks, chargers, audio, wearables, and everyday gadgets. I handled front-end development and web management across category browsing, featured sections, and retail + wholesale flows.",
    tags: ["Odoo", "eCommerce", "HTML/CSS"],
    images: ["/projects/powerology_01.jpg", "/projects/powerology_02.jpg"],
    demo: "https://powerology.me",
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
