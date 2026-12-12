"use client";

import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import BeyondTheCode from "@/components/BeyondTheCode";
import Playground from "@/components/Playground";
import XPresence from "@/components/XPresence";
import Contact from "@/components/Contact";
import ScrollProgress from "@/components/ScrollProgress";
import SectionRail from "@/components/SectionRail";
import CommandPalette from "@/components/CommandPalette";
import ProjectDrawer from "@/components/ProjectDrawer";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Project } from "@/lib/data";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useSmoothScroll();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="dot-matrix-bg relative w-full min-h-screen overflow-x-clip transition-colors duration-300">
      <CustomCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <ScrollProgress />
      <SectionRail />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Unified Framed Architectural Column */}
      <div
        className="max-w-[820px] mx-auto w-full relative transition-colors duration-300"
        style={{
          backgroundColor: "var(--arch-surface)",
          borderLeft: "1px solid var(--arch-border)",
          borderRight: "1px solid var(--arch-border)",
        }}
      >
        <Hero onOpenCommand={() => setCommandOpen(true)} />
        <div className="arch-dashed-band" />
        <About />
        <div className="arch-dashed-band" />
        <Experience />
        <div className="arch-dashed-band" />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <div className="arch-dashed-band" />
        <Skills />
        <div className="arch-dashed-band" />
        <BeyondTheCode />
        <div className="arch-dashed-band" />
        <Playground />
        <div className="arch-dashed-band" />
        <XPresence />
        <div className="arch-dashed-band" />
        <Contact />
      </div>
    </main>
  );
}
