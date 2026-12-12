// Skill names must match the entries in each project's `stack` (and each job's `tech`)
// exactly for the highlight to link them. Edit this list to match what you actually know.
export type SkillGroup = {
  name: string;
  color: string;
  tint: string;
  on: string; // readable text color on `color`
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Web",
    color: "#3291ff",
    tint: "#3291ff1f",
    on: "#000000",
    skills: ["HTML", "CSS", "React", "Flutter", "FastAPI", "PostgreSQL", "Firebase"],
  },
  {
    name: "Game",
    color: "#f81ce5",
    tint: "#f81ce51f",
    on: "#000000",
    skills: ["Unity", "PlayCanvas"],
  },
  {
    name: "AI",
    color: "#50e3c2",
    tint: "#50e3c21f",
    on: "#000000",
    skills: ["Keras", "TensorFlow", "PyTorch", "MediaPipe", "Pandas", "Matplotlib", "scikit-learn"],
  },
  {
    name: "Languages",
    color: "#f5a623",
    tint: "#f5a6231f",
    on: "#000000",
    skills: ["Python", "JavaScript", "TypeScript", "Java", "C++", "PHP"],
  },
  {
    name: "Foundations",
    color: "#a78bfa",
    tint: "#a78bfa1f",
    on: "#000000",
    skills: ["OOP", "Mathematics", "Basic IT"],
  },
];

const FALLBACK = { color: "#ededed", tint: "#ffffff14", on: "#000000" };

// Coursework isn't listed in the skills menu, but borrows the color of the closest group
const courseGroups: Record<string, string> = {
  "Data Science": "AI",
  "Artificial Intelligence": "AI",
  "Android Development": "Web",
  "iOS Development": "Web",
  "Fullstack Development": "Web",
  "Game Design and Development": "Game",
  "Software Engineering": "Foundations",
  "DevOps Workflow": "Foundations",
};

// Colors for a skill, taken from its group. Unknown skills get a neutral look.
export function skillTheme(name: string) {
  const g = skillGroups.find(
    (group) => group.skills.includes(name) || group.name === courseGroups[name]
  );
  return g ? { color: g.color, tint: g.tint, on: g.on } : FALLBACK;
}
