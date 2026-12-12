import { caseStudies } from "@/lib/case-studies";
import { skillGroups } from "@/lib/skills";

export type Category = "Web" | "AI" | "Games" | "Other";

// color = solid accent, tint = soft background, on = text color that is readable on the accent
export const categories: Record<Category, { color: string; tint: string; on: string }> = {
  Web: { color: "#3291ff", tint: "#3291ff1f", on: "#000000" },
  AI: { color: "#50e3c2", tint: "#50e3c21f", on: "#000000" },
  Games: { color: "#f81ce5", tint: "#f81ce51f", on: "#000000" },
  Other: { color: "#f5a623", tint: "#f5a6231f", on: "#000000" },
};

export type Project = {
  slug: string;
  title: string;
  pitch: string;
  category: Category;
  alsoIn?: Category[]; // extra markers the stack alone does not show
  stack: string[]; // use the same spelling as lib/skills.ts so colors and highlights work
  details: string;
  image?: string; // shown at the top of the card: a path in /public (png, jpg, webp, gif or svg; 16:9 works best)
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "moringa",
    image: "/moringazulfi.png",
    title: "Moringa",
    pitch: "A moringa production line web app based on React and FastAPI with Firebase Auth.",
    category: "Web",
    stack: ["React", "FastAPI", "PostgreSQL", "Firebase"],
    details:
      "I led the group that built it. Firebase handles user login and PostgreSQL stores the data. Functionality is still incomplete, so I use it to show my progress as a developer.",
    links: [
      // Replace with this project's repository
      { label: "GitHub", href: "https://github.com/WowCodeSusah" },
    ],
  },

  // Templates: replace the text and stack, or delete the ones you don't need.
  {
    slug: "ChefCHoice",
    image: "/ChefChoice.png",
    title: "Chef's Choice",
    pitch: "A website concept about a delivery system for clean food.",
    category: "Web",
    stack: ["HTML", "CSS", "JavaScript"],
    details: "Standard HTML website with video and picture display, as well as reactive menus using javascript.",
    links: [
      // Replace with this project's repository
      { label: "GitHub", href: "https://github.com/WowCodeSusah" },
    ],
  },
  {
    slug: "BasketballFreeThrow",
    image: "/BasketballAi.jpg",
    title: "Basketball Free Throw AI",
    pitch: "A basketball AI to predict free throw with Flutter.",
    category: "AI",
    stack: ["Python", "Keras", "TensorFlow", "MediaPipe", "Flutter"],
    details: "Using CNN and VGG models to predict free throw shot rate from posture, data from over 232 videos with Flutter APK for frontend deployment.",
    links: [
      // Replace with this project's repository
      { label: "GitHub", href: "https://github.com/WowCodeSusah" },
    ],
  },
  {
    slug: "redcardML",
    image: "/redcardML.jpg",
    title: "Football Red Card Analysis",
    pitch: "A football analysis on the effects of red card on the game using machine learning algorithms.",
    category: "AI",
    stack: ["Python", "Pandas", "Matplotlib", "scikit-learn"],
    details: "Data Analyst on football red cards effect in a game, using SVM and KNN algorithms.",
    links: [
      // Replace with this project's repository
      { label: "GitHub", href: "https://github.com/WowCodeSusah" },
    ],
  },
  {
    slug: "SHOMeHow-3D",
    image: "/playcanvas.jfif",
    title: "SHOMeHow-3D",
    pitch: "VR / AR Project to simulate learning environment in PlayCanvas with Photon",
    category: "Games",
    alsoIn: ["Web"],
    stack: ["PlayCanvas", "TypeScript"],
    details: "Simulating a chemist learning environment with 3D models and a presentation screen as well as a quiz area completely in web.",
    links: [
      // Replace with this project's repository
      { label: "GitHub", href: "https://github.com/WowCodeSusah" },
    ],
  },
  {
    slug: "rouguelike",
    image: "/rouguelike.jfif",
    title: "Roguelike ML Agent",
    pitch: "Roguelike project with a reinforcement learning algorithm that handles UI roguelike elements as well as combat",
    category: "Games",
    stack: ["Python", "Unity", "PyTorch", "Keras"],
    details: "Roguelike game made with unity using CNN models for enemies and players character using reinforcement learning.",
    links: [
      // Replace with this project's repository
      { label: "GitHub", href: "https://github.com/WowCodeSusah" },
    ],
  },
  {
    slug: "binusmon",
    image: "/binusmon.png",
    title: "Binusmon",
    pitch: "A pokemon game with an interesting concept using JavaFX.",
    category: "Games",
    stack: ["Java"],
    details: "Using JavaFX for UI aspects and animations, with stats and even type advantages with over 30 moves",
    links: [
      // Replace with this project's repository
      { label: "GitHub", href: "https://github.com/WowCodeSusah" },
    ],
  },
];

// A project's markers: its main category, then any other area found in its stack
const areas: Record<string, Category> = { Web: "Web", AI: "AI", Game: "Games" };

export function projectCategories(p: Project): Category[] {
  const fromStack = p.stack.flatMap((s) => {
    const group = skillGroups.find((g) => g.skills.includes(s));
    return group && areas[group.name] ? [areas[group.name]] : [];
  });
  return [...new Set([p.category, ...(p.alsoIn ?? []), ...fromStack])];
}

// A project gets a "Learn more" page as soon as lib/case-studies.ts has an entry for its slug
export function learnMorePath(p: Project): string | undefined {
  return caseStudies[p.slug] ? `/projects/${p.slug}` : undefined;
}

// The links under "Show details": a "Live demo" first when the project's page has a liveUrl, then its own links
export function projectLinks(p: Project): { label: string; href: string }[] {
  const live = caseStudies[p.slug]?.liveUrl;
  return [...(live ? [{ label: "Live demo", href: live }] : []), ...(p.links ?? [])];
}
