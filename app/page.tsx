import Contact from "@/components/home/Contact";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import Blogs from "@/components/home/Blogs";
import Skills from "@/components/home/Skills";
import Profiles from "@/components/home/Profile";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 gap-12 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <Projects />
      <Blogs />
      <Skills />
      <Experience />
      <Profiles />
      <Contact />
    </div>
  );
}
