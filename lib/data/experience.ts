export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  contributions: string[];
}

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Software Engineer",
    company: "GlobalLogic",
    duration: "Aug 2025 - Present",
    contributions: [
      "Developed and maintained RESTful APIs using Java and Spring Boot for production-grade applications",
      "Worked with PostgreSQL for database design, query optimization, and data handling",
      "Containerized services using Docker to ensure consistent development and deployment environments",
      "Contributed to mobile automation testing using Appium, writing and maintaining test scripts",
      "Collaborated with cross-functional teams to debug issues and improve system reliability"
    ]
  },
  {
    id: "2",
    role: "Full Stack Development Intern",
    company: "Easedraft",
    duration: "Feb 2024 - Jul 2024",
    contributions: [
      "Built full-stack features using Next.js, Express, and MongoDB for document and presentation generation platforms",
      "Developed modules for team collaboration, including team creation, management, and shared workflows",
      "Worked on complex UI functionalities like SVG element stacking, positioning, and resizing in presentation editor",
      "Implemented backend APIs and handled data flow between frontend and database",
      "Debugged and resolved issues across document and presentation generation modules"
    ]
  },
  {
    id: "3",
    role: "GDSC Cloud Facilitator",
    company: "GDSC BIT Sindri",
    duration: "Oct 2023 - Feb 2024",
    contributions: [
      "Facilitated Google Cloud Study Jam and guided participants through GCP-based hands-on labs",
      "Helped over 80+ students successfully complete the program, achieving Tier 1 recognition for the college",
      "Resolved technical queries related to Google Cloud Platform services and lab environments",
      "Supported participants in understanding cloud concepts and completing assigned tasks"
    ]
  },
  {
    id: "4",
    role: "Technical Secretary",
    company: "HnCC / ECE Society, BIT Sindri",
    duration: "Sep 2024 - Jun 2025",
    contributions: [
      "Managed technical activities and coordinated events for the club and department society",
      "Developed and deployed the hackathon website for event registrations and information",
      "Organized coding contests and technical events to promote competitive programming culture",
      "Conducted sessions on Git and GitHub to help students learn version control and collaboration"
    ]
  }
];