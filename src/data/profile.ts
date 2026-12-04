/** Source of truth: the owner's résumé (E01_92_RS.pdf). Nothing here is estimated or embellished. */
export const profile = {
  name: "VENKATAPATHY S.",
  role: "Software Engineer",
  location: "Chennai, Tamil Nadu, India",
  coordinates: "13.0827° N · 80.2707° E",
  email: "venkatapathy.work@gmail.com",
  github: "https://github.com/VENKATAPATHY376",
  linkedin: "https://www.linkedin.com/in/venkatapathy78/",
  resume: "/Venkatapathy_S_Resume.pdf",
  summary:
    "Computer Science (AI/ML) undergraduate and software intern with hands-on experience building full-stack web and mobile applications, RESTful APIs and database-backed systems. Practical experience in authentication, payments, cloud services and AI-integrated features.",
  about:
    "I build the whole path a feature takes: the screen in React Native or React, the REST API behind it in Spring Boot or Node.js, and the database underneath. My internship at YaazTech put that into production, with payments, email, AI and fixes for the bugs that only show up live."
};

export const facts = [
  { label: "Based in", value: "Chennai, India" },
  { label: "Studying", value: "B.Tech CSE (AI/ML), 2028" },
  { label: "CGPA", value: "8.7 / 10" },
  { label: "Latest role", value: "Software intern, YaazTech" }
];

export type TimelineEntry = {
  when: string;
  title: string;
  place: string;
  bullets?: string[];
  tags?: string[];
  tagLabel?: string;
};

export const timeline: TimelineEntry[] = [
  {
    when: "Jun 2026 – Jul 2026",
    title: "Software Engineering Intern",
    place: "YaazTech, Chennai",
    bullets: [
      "Developed features for FRMS, a fintech and edtech platform (React Native, TypeScript, Spring Boot, DynamoDB), integrating three services: Razorpay payments, AWS SES email and Groq AI.",
      "Implemented a reward points system across two codebases, frontend and backend, and resolved a CORS conflict that was blocking API calls.",
      "Built GVG, a chit fund app (React Native, Spring Boot, DynamoDB), with three core admin and user screens, cumulative payment schedule logic and two settlement workflows, partial and full.",
      "Debugged layered API and authentication bugs, fixed production API URL mismatches, and added session persistence."
    ]
  },
  {
    when: "Aug 2024 – Jun 2028",
    title: "B.Tech, Computer Science and Engineering (AI/ML)",
    place: "Sri Ramachandra Engineering and Technology, Chennai",
    bullets: ["CGPA 8.7 / 10."],
    tagLabel: "Relevant coursework",
    tags: ["Computer Networks", "Databases", "Machine Learning", "Data Mining", "Image Processing"]
  }
];

export const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "SQL"] },
  {
    group: "Backend and APIs",
    items: ["Spring Boot", "Node.js", "Express", "RESTful APIs", "JWT authentication", "Razorpay", "AWS SES"]
  },
  { group: "Frontend and mobile", items: ["React", "React Native (Expo)", "Angular", "Flutter"] },
  {
    group: "Databases and cloud",
    items: ["MongoDB (geospatial indexing)", "DynamoDB", "SQL", "AWS (EC2, DynamoDB, SES)", "Docker", "Kubernetes", "Render", "Netlify"]
  },
  { group: "Fundamentals", items: ["Data structures and algorithms", "Operating systems", "System design", "Git"] }
];
