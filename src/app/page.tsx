import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Certificates } from "@/components/Certificates";
import { BlogTeaser } from "@/components/BlogTeaser";
import { TechRoundup } from "@/components/TechRoundup";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" itemScope itemType="https://schema.org/ProfilePage">
        {/* Crawlable summary for search / AI answer engines */}
        <p className="sr-only">
          Parth Patva is a Software Engineer in Mumbai specializing in FinTech
          and trade-finance platforms, Spring Boot, Angular, Flutter, Kafka, and
          applied AI/ML. Currently at Veefin. Former Technical Lead and
          Co-Founder at OneThrive. B.Tech in Artificial Intelligence and Machine
          Learning from Dwarkadas J. Sanghvi College of Engineering.
        </p>
        {/* Progressive disclosure: hero first, then ambient skills, then depth on scroll */}
        <Hero />
        <SkillsMarquee />
        <About />
        <Projects />
        <Experience />
        <Certificates />
        <BlogTeaser />
        <TechRoundup />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}
