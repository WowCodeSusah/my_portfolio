export type Job = {
  image?: string; // path in /public, square works best; leave out to show the placeholder
  role: string;
  company: string;
  type?: string; // e.g. "Full-time", "Internship", "Contract"
  start: string;
  end: string; // "Present" if you're still there
  highlights: string[];
  tech: string[]; // use the same spelling as lib/skills.ts so colors and highlights work
};

// Placeholder content, newest first. Replace every field, and delete entries you don't need.
export const experience: Job[] = [
  {
    role: "Technology Mentor",
    company: "Digimaker",
    type: "Part-time",
    start: "Jan 2026",
    end: "Jul 2026",
    highlights: [
      "Taught kids aged 6 to 10 a range of programming languages, including Python, C++, and JavaScript.",
      "Teaching in 3 different schools with a multitude of different cultures, adapting well to each culture.",
    ],
    tech: ["C++", "Python", "JavaScript"],
    image: "/digimaker.jfif"
  },
  {
    role: "Web Developer Intern",
    company: "PT Rohto Laboratories Indonesia",
    type: "Internship",
    start: "Feb 2025",
    end: "Jul 2025",
    highlights: [
      "Developed a fully functional frontend website with PHP, Javascript, and CSS.",
      "Designed the frontend UI/UX elements based on features that were requested by the client.",
    ],
    tech: ["PHP", "JavaScript", "CSS"],
    image: "/rohto.jfif"
  },
  {
    role: "Student Mentor",
    company: "Bina Nusantara Indonesia",
    type: "Full-time",
    start: "Feb 2024",
    end: "Jun 2024",
    highlights: [
      "Mentored students one-on-one in mathematics and Java programming.",
      "Managed a tight mentoring schedule alongside my own commitments.",
    ],
    tech: ["Java", "Mathematics"],
    image: "/binus.jfif"
  },
  {
    role: "Teacher Assistant",
    company: "Bina Nusantara Indonesia",
    type: "Full-time",
    start: "Sep 2023",
    end: "Oct 2023",
    highlights: [
      "Worked with teaching staff to mentor 20+ university students in Python, C and CS concepts.",
      "Guided students on their final project ideas and design.",
    ],
    tech: ["OOP", "Basic IT", "Python"],
    image: "/binus.jfif"
  },
];

// Stable id used for jump links and animation keys.
export const jobId = (job: Job) =>
  `job-${`${job.company}-${job.start}`.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
