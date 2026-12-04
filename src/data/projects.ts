import type { Project } from "@/types/project";

/**
 * Source of truth: the owner's résumé. Add `href` to any entry once a public
 * repository or live demo exists, and a link renders automatically.
 */
export const projects: Project[] = [
  {
    number: "01",
    name: "FRMS",
    category: "Fintech and edtech platform · YaazTech internship",
    summary:
      "A mobile platform with a React Native client and a Spring Boot backend, bringing payments, email and AI features together behind one API.",
    contributions: [
      "Integrated three services: Razorpay payments, AWS SES email and Groq AI.",
      "Implemented a reward points system across the frontend and backend codebases.",
      "Resolved a CORS conflict that was blocking API calls."
    ],
    facts: [
      { label: "Integrations", value: "3 services" },
      { label: "Codebases", value: "2 (app and API)" },
      { label: "Data", value: "DynamoDB" },
      { label: "Language", value: "TypeScript, Java" }
    ],
    stack: ["React Native", "TypeScript", "Spring Boot", "DynamoDB", "Razorpay", "AWS SES", "Groq"],
    status: "published"
  },
  {
    number: "02",
    name: "GVG chit fund app",
    category: "Chit fund management · YaazTech internship",
    summary:
      "A chit fund app with separate admin and member experiences, on a React Native client and a Spring Boot and DynamoDB backend.",
    contributions: [
      "Built three core admin and user screens.",
      "Wrote cumulative payment schedule logic.",
      "Added two settlement workflows, partial and full.",
      "Debugged layered API and authentication bugs, fixed production API URL mismatches, and added session persistence."
    ],
    facts: [
      { label: "Core screens", value: "3" },
      { label: "Settlement workflows", value: "2" },
      { label: "Users", value: "Admins and members" },
      { label: "Data", value: "DynamoDB" }
    ],
    stack: ["React Native", "Spring Boot", "DynamoDB"],
    status: "published"
  },
  {
    number: "03",
    name: "Full-stack blogging platform",
    category: "Web application · personal project",
    summary:
      "A blogging platform where authors and readers both earn, with AI-assisted writing tools and automated post scheduling.",
    contributions: [
      "Built 31 REST endpoints (about 8,600 lines of code) with JWT authentication.",
      "Designed a dual author and reader monetization engine using 70/30 and 80/20 revenue splits.",
      "Developed eight AI-powered content endpoints: SEO scoring, grammar, headings and suggestions.",
      "Deployed on Render, Netlify and GitHub Pages with health checks and graceful database-failure handling, and wrote an automated five-user test suite."
    ],
    facts: [
      { label: "REST endpoints", value: "31" },
      { label: "AI endpoints", value: "8" },
      { label: "Post scheduling", value: "60 seconds" },
      { label: "Image uploads", value: "Up to 10 MB" }
    ],
    stack: ["Node.js", "Express", "MongoDB", "JavaScript", "JWT"],
    status: "published"
  },
  {
    number: "04",
    name: "On-demand home services platform",
    category: "Web application · personal project",
    summary:
      "A platform that connects users with verified home service professionals, with a REST API and MongoDB data models underneath.",
    contributions: [
      "Architected the RESTful APIs and MongoDB data models.",
      "Implemented secure authentication, booking, payment integration and feedback.",
      "Built an admin panel for services, providers and promotions.",
      "Engineered location-based provider filtering within a 3 km radius using MongoDB geolocation queries."
    ],
    facts: [
      { label: "Search radius", value: "3 km" },
      { label: "Admin panel", value: "Services, providers, promotions" }
    ],
    stack: ["Node.js", "Express", "MongoDB"],
    status: "published"
  },
  {
    number: "05",
    name: "Location-based service provider finder",
    category: "Geospatial backend and mobile client · personal project",
    summary:
      "A geospatial search backend that finds providers near a user, with a Flutter client that fetches the location in real time.",
    contributions: [
      "Designed the geospatial backend using GeoJSON and MongoDB 2dsphere indexing.",
      "Built a search API with a configurable 3 to 5 km radius.",
      "Integrated real-time location fetching in Flutter and optimized geospatial queries to reduce search latency."
    ],
    facts: [
      { label: "Search radius", value: "3–5 km, configurable" },
      { label: "Index", value: "2dsphere" }
    ],
    stack: ["MongoDB", "GeoJSON", "Flutter"],
    status: "published"
  }
];
