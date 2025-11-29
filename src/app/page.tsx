import { Hero } from "@/components/sections/Home/Hero";
import { ServicesPreview } from "@/components/sections/Home/ServicesPreview";
import { ProjectsPreview } from "@/components/sections/Home/ProjectsPreview";
import { TeamPreview } from "@/components/sections/Home/TeamPreview";
import { ContactCTA } from "@/components/sections/Home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <ProjectsPreview />
      <TeamPreview />
      <ContactCTA />
    </>
  );
}
