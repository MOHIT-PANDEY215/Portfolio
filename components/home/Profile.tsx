'use client'
import { motion } from "motion/react";
import { Download, Code2, Trophy, Briefcase, ExternalLink } from "lucide-react";
import { Button } from "../ui/button";

interface Profile {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  url: string;
  description: string;
}

interface FreelanceProfile {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  url: string;
  description: string;
}

const codingProfiles: Profile[] = [

  {
    name: "LeetCode",
    icon: Code2,
    url: "https://leetcode.com//u/pandeymohit215/",
    description: "500+ problems solved"
  },
  {
    name: "CodeChef",
    icon: Trophy,
    url: "https://www.codechef.com/users/pandeymohit215",
    description: "2★ coder | Contest participant"
  },
  {
    name: "GFG",
    icon: Code2,
    url: "https://www.geeksforgeeks.org/profile/pandeymohit215",
    description: "300+ problems solved"
  },

];

const freelanceProfiles: FreelanceProfile[] = [
  //   {
  //     name: "Upwork",
  //     icon: Briefcase,
  //     url: "",
  //     description: ""
  //   },
  //   {
  //     name: "Fiverr",
  //     icon: Briefcase,
  //     url: "",
  //     description: ""
  //   },
  //   {
  //     name: "Freelancer",
  //     icon: Briefcase,
  //     url: "",
  //     description: ""
  //   }
];

export default function Profiles() {
  return (
    <section id="profiles" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Resume Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-20"
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">
              Resume
            </h2>

            <p className="text-muted-foreground mx-auto max-w-2xl">
              View my resume directly or download the PDF version
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">

            {/* Top Actions */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-muted/30">
              <div>
                <h4 className="font-semibold">Mohit Pandey Resume</h4>
                <p className="text-sm text-muted-foreground">
                  Full Stack Developer
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="/mohit_resume_26.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>

                <a href="/mohit_resume_26.pdf" download>
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    <Download className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>

            {/* PDF Preview */}
            <div className="h-[500px] bg-muted/20">
              <iframe
                src="/mohit_resume_26.pdf"
                className="w-full h-full"
                title="Resume Preview"
              />
            </div>
          </div>
        </motion.div>

        {/* Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-0"
        >
          <h3 className="text-2xl font-semibold mb-6 text-center">Coding Platforms</h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-6">
            {codingProfiles.map((profile, index) => {
              const Icon = profile.icon;
              return (
                <motion.a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="group relative rounded-2xl border border-border bg-card p-6 hover:border-border/60 transition-all duration-300"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl bg-accent group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-600 transition-all duration-300">
                        <Icon className="w-6 h-6 group-hover:text-white transition-colors" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">{profile.name}</h4>
                    <p className="text-sm text-muted-foreground">{profile.description}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* Freelance Profiles */}
        {
          freelanceProfiles.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-center">Freelance Platforms</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {freelanceProfiles?.map((profile, index) => {
                  const Icon = profile.icon;
                  return (
                    <motion.a
                      key={profile.name}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      className="group relative rounded-2xl border border-border bg-card p-6 hover:border-border/60 transition-all duration-300"
                    >
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative">
                        <div className="flex items-start justify-between mb-4">
                          <div className="p-3 rounded-xl bg-accent group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-600 transition-all duration-300">
                            <Icon className="w-6 h-6 group-hover:text-white transition-colors" />
                          </div>
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </div>
                        <h4 className="font-semibold text-lg mb-2">{profile.name}</h4>
                        <p className="text-sm text-muted-foreground">{profile.description}</p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          )
        }

      </div>
    </section>
  );
}
