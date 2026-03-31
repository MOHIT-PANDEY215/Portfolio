'use client'
import { motion } from "motion/react";
import { Code2, Database, Server, Wrench, Brain } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: <Code2 className="w-6 h-6" />,
    skills: [
      "React",
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Framer Motion",
      "Responsive Design",
      "React Query / TanStack Query",
      "Performance Optimization",
    ],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Backend",
    icon: <Server className="w-6 h-6" />,
    skills: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST API Design",
      "Authentication (JWT, OAuth)",
      "Microservices Basics",
      "API Security",
      "WebSockets",
      "Rate Limiting & Caching"
    ],
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Database & Caching",
    icon: <Database className="w-6 h-6" />,
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Prisma ORM",
      "Database Indexing",
      "Query Optimization",
      "Schema Design",
      "Transactions"
    ],
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "DevOps & Tools",
    icon: <Wrench className="w-6 h-6" />,
    skills: [
      "Docker",
      "CI/CD",
      "Vercel",
      "Render",
      "Git/GitHub",
      "Linux",
      "Nginx",
      "Environment Management"
    ],
    color: "from-orange-500 to-yellow-500"
  },
  {
  title: "Core CS",
  icon: <Brain className="w-6 h-6" />,
  skills: [
    "Data Structures & Algorithms",
    "System Design Basics",
    "OOPs",
    "Operating Systems",
    "DBMS"
  ],
  color: "from-indigo-500 to-purple-500"
}
];

  return (
    <section id="skills" className="py-20 bg-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative p-8 rounded-2xl border border-border bg-card hover:border-border/60 transition-all duration-300 h-full">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${category.color} mb-6`}>
                  <div className="text-white">
                    {category.icon}
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-6">{category.title}</h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-lg bg-accent text-sm border border-border hover:bg-accent/80 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
