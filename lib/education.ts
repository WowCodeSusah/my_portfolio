export type Study = {
  image?: string; // path in /public, square works best; leave out to show the placeholder
  degree: string;
  school: string;
  location?: string;
  start: string;
  end: string;
  grade?: string; // GPA, honors or class rank, only if you want to show it
  highlights: string[];
  coursework?: string[];
};

// Placeholder content, newest first. Replace every field, and delete entries you don't need.
export const education: Study[] = [
  {
    degree: "Computer Science",
    school: "Binus International",
    location: "Jakarta",
    start: "2022",
    end: "2025",
    grade: "GPA 3.80",
    highlights: [
      "Built many projects surrounding DS, AI, Web, and mobile applications",
      "Proud to be an event coordinator for HIMTI (Himpunan Teknologi), Mentor, and Teaching Assistant",
    ],
    coursework: ["Data Science", "Artificial Intelligence", "Android Development", "Fullstack Development"],
    image: "/binus.jfif"
  },
  {
    degree: "Information Technology",
    school: "RMIT University",
    start: "2025",
    end: "2026",
    grade: "GPA 3.60",
    highlights: ["Developed a full iOS application and finished a whole game development project with a team of 5 focusing on DevOps"],
    coursework: ["iOS Development", "Game Design and Development", "Software Engineering", "DevOps Workflow"],
    image: "/rmit.jfif"
  },
];
