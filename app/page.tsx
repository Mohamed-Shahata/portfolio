import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Hero } from "@/components/sections/hero";
import { WhatIBuild } from "@/components/sections/what-i-build";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Packages } from "@/components/sections/packages";
import { Process } from "@/components/sections/process";
import { FAQSection } from "@/components/sections/faq-section";
import { Contact } from "@/components/sections/contact";
import { getPublishedProjects } from "@/lib/data";

export const revalidate = 0;

export default async function Home() {
  const projects = await getPublishedProjects();

  return (
    <>
      <Navbar />
      <main className="relative flex-1 overflow-x-clip">
        <AnimatedBackground />
        <Hero />
        <WhatIBuild />
        <FeaturedProjects projects={projects} />
        <Packages />
        <Process />
        <FAQSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
