'use client';

import React from 'react';
import { BookWrapper } from '@/components/book/book-wrapper';
import CoverPage from '@/components/content/cover-page';
import AboutPage from '@/components/content/about-page';
import SkillsPage from '@/components/content/skills-page';
import ProjectsPage from '@/components/content/projects-page';
import ResumePage from '@/components/content/resume-page';
import ContactPage from '@/components/content/contact-page';

import BalatroAnimation from '@/components/animations/balatro-animation';
import GalaxyAnimation from '@/components/animations/galaxy-animation';
import ColorBendsAnimation from '@/components/animations/color-bends-animation';
import BallpitAnimation from '@/components/animations/ballpit-animation';
import HyperspeedAnimation from '@/components/animations/hyperspeed-animation';

export default function Home() {
  const pages = [
    <CoverPage key="cover" />,
    <AboutPage key="about" />,
    <SkillsPage key="skills" />,
    <ProjectsPage key="projects" />,
    <ResumePage key="resume" />,
    <ContactPage key="contact" />,
  ];

  const animations = [
    <BalatroAnimation key="balatro" />,
    <GalaxyAnimation key="galaxy" />,
    <ColorBendsAnimation key="color-bends" />,
    <BallpitAnimation key="ballpit" />,
    <HyperspeedAnimation key="hyperspeed" />,
    <div key="contact-bg" className="bg-background w-full h-full" />, // Static background for contact page
  ];

  return (
    <main className="flex h-screen w-screen items-center justify-center overflow-hidden bg-background perspective-[2000px]">
      <BookWrapper pages={pages} animations={animations} />
    </main>
  );
}
