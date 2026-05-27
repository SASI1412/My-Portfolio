import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Certifications from '../components/Certifications';
import Courses from '../components/Courses';
import Achievements from '../components/Achievements';
import Hobbies from '../components/Hobbies';
import Contact from '../components/Contact';
import SectionDivider from '../components/SectionDivider';

export default function Home() {
  return (
    <main className="bg-[#030712] min-h-screen">
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Certifications />
      <SectionDivider />
      <Courses />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Hobbies />
      <SectionDivider />
      <Contact />
    </main>
  );
}
