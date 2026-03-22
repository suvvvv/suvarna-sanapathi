import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhatIBuild } from "@/components/sections/WhatIBuild";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Metrics } from "@/components/sections/Metrics";
import { Contact } from "@/components/sections/Contact";

/**
 * Home page composition.
 * — Edit section order here if needed.
 * — Copy and links live in `src/lib/site-content.ts`.
 */
export default function Home() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <About />
        <WhatIBuild />
        <Skills />
        <Experience />
        <FeaturedProjects />
        <Metrics />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
