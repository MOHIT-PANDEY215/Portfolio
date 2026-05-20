export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: string;
  image: string;
  features: string[];
  architecture: string;
  githubUrl: string;
  liveUrl: string;
  screenshots: string[];
}

export const projects: Project[] = [
  {
    id: "hostel-saathi",
    title: "HostelSaathi",
    description:
      "A full-stack hostel management platform with complaint tracking, room allocation, worker management, and role-based dashboards.",

    longDescription:
      "HostelSaathi is a modern hostel operations management system designed for educational institutions. The platform provides dedicated dashboards for students, wardens, workers, and administrators. It streamlines complaint resolution workflows, room allocation, worker assignment, occupancy tracking, and hostel analytics through an intuitive and responsive interface.",

    techStack: [
      "Next.js",
      "Express.js",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN UI",
      "Zustand",
      "React Query",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "Multer",
    ],

    category: "Full Stack SaaS",

    image: "/projects/hostel-saathi/image.png",

    features: [
      "Role-based dashboards for Students, Wardens, Workers, and Admins",
      "JWT authentication with secure route protection",
      "Complaint lifecycle tracking system",
      "Worker assignment and task management",
      "Room occupancy and hostel analytics",
      "Image upload support using Cloudinary",
      "Responsive and modern dashboard UI",
      "Real-time status updates for complaints",
    ],

    architecture:
      "Built using a modern full-stack architecture with Next.js frontend and Express.js backend. State management handled using Zustand and React Query. MongoDB used for persistent data storage with JWT-based authentication and Cloudinary for media handling.",

    githubUrl: "https://github.com/MOHIT-PANDEY215/Hostel_Saathi",

    liveUrl: "https://hostel-saathi.mohit-pandey.com",

    screenshots: [
    ],
  },

  {
    id: "findhomie",

    title: "FindHomie",

    description:
      "A roommate and housing discovery platform focused on compatibility-based matching and modern user experience.",

    longDescription:
      "FindHomie is a modern roommate and housing platform built for students, expats, and young professionals. The platform focuses on compatibility-driven matching using lifestyle preferences, onboarding flows, and intuitive swipe-based interactions. It provides a clean and responsive user experience optimized for modern web usage.",

    techStack: [
      "React",
      "MongoDB",
      "Hero UI",
      "Socket.io",
      "Tailwind CSS",
      "Responsive Design",
      "REST APIs",
    ],

    category: "Freelance Project",

    image: "/projects/findhomie/image.png",

    features: [
      "Swipe-based roommate discovery experience",
      "Compatibility-focused matching system",
      "Lifestyle preference onboarding flows",
      "Responsive mobile-first design",
      "Interactive profile browsing experience",
      "Secure authentication workflows",
      "Modern UI animations and transitions",
      "Housing and roommate exploration system",
    ],

    architecture:
      "Frontend-focused application built with React and modern UI libraries. Designed with reusable components, responsive layouts, and scalable frontend architecture for smooth user interaction and onboarding experiences.",

    githubUrl: "",

    liveUrl: "https://findhomie.com",

    screenshots: [],
  },
  {
  id: "ece-society",

  title: "ECE Society Website",

  description:
    "Official website for the Electronics & Communication Engineering Society of BIT Sindri featuring events, team management, galleries, and society activities.",

  longDescription:
    "Developed and maintained the official ECE Society platform for BIT Sindri to showcase department activities, technical events, workshops, team members, alumni interactions, and society initiatives. The platform provides a modern and responsive experience with dynamic sections for event highlights, faculty information, achievements, and technical community engagement.",

  techStack: [
    "Next.js",
    "Tailwind CSS",
    "Framer Motion",
    "TypeScript",
    "Responsive Design",
  ],

  category: "Organization Platform",

  image: "/projects/ece-society/image.png",

  features: [
    "Responsive organization website",
    "Dynamic team and faculty showcase",
    "Event and gallery management sections",
    "Modern UI with smooth animations",
    "Department and alumni information pages",
    "SEO-friendly architecture",
    "Mobile-first optimized experience",
    "Interactive contact and informational sections",
  ],

  architecture:
    "Frontend application built using Next.js with reusable UI components and responsive layouts. Designed to provide scalable content presentation for departmental activities, technical events, and organizational management.",

  githubUrl: "https://github.com/ecesocietybit/Website",

  liveUrl: "https://ecesociety.bitsindri.ac.in",

  screenshots: [
  ],
},
];
