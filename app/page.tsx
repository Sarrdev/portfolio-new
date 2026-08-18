import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { Process } from "@/components/sections/Process";
import { Technologies } from "@/components/sections/Technologies";
import { PersonalNote } from "@/components/sections/PersonalNote";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Experience />
      <Expertise />
      <Process />
      <Technologies />
      <PersonalNote />
      <Contact />
    </>
  );
}
