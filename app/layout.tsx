import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohit Pandey - Software Engineer",
  description: "I am a software engineer specializing in building scalable web applications. With expertise in MERN stack, Spring Boot, PostgreSQL and cloud technologies, I create efficient and user-friendly solutions. Passionate about open-source contributions and continuous learning, I am dedicated to delivering high-quality software that meets client needs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-screen bg-background text-foreground dark">
        <Navbar/>
        <main>

        {children}
        </main>
        <Footer/>
        <Toaster />
      </body>
    </html>
  );
}
