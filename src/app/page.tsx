
'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, User, Code, Briefcase, FileText, Mail } from 'lucide-react';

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
import { useBook, BookProvider } from '@/hooks/use-book';
import { cn } from '@/lib/utils';

const pageComponents = [
  CoverPage,
  AboutPage,
  SkillsPage,
  ProjectsPage,
  ResumePage,
  ContactPage,
];

const animationComponents = [
  BalatroAnimation,
  GalaxyAnimation,
  ColorBendsAnimation,
  BallpitAnimation,
  HyperspeedAnimation,
  () => <div className="bg-background w-full h-full" />,
];

const pageDetails = [
    { title: "Cover", icon: <BookOpen /> },
    { title: "About Me", icon: <User /> },
    { title: "Skills", icon: <Code /> },
    { title: "Projects", icon: <Briefcase /> },
    { title: "Resume", icon: <FileText /> },
    { title: "Contact", icon: <Mail /> },
];

const SidebarNav = () => {
    const { currentPage, turnPage } = useBook();
    return (
        <aside className="absolute top-1/2 -translate-y-1/2 left-8 h-auto w-16 md:w-64 z-50 flex items-center justify-start p-4">
            <div className="flex flex-col gap-4 p-2 rounded-full border border-white/10 bg-black/20 backdrop-blur-md">
                {pageDetails.map((page, index) => (
                    <button
                        key={page.title}
                        onClick={() => turnPage(index)}
                        className={cn(
                            "flex items-center justify-center md:justify-start gap-4 p-3 rounded-full transition-colors duration-300 text-primary-foreground/60 hover:text-primary-foreground",
                            currentPage === index ? 'bg-primary/20 text-primary-foreground' : 'hover:bg-white/10'
                        )}
                        aria-label={`Go to ${page.title} page`}
                    >
                        <div className="w-6 h-6">{page.icon}</div>
                        <span className="hidden md:inline">{page.title}</span>
                    </button>
                ))}
            </div>
        </aside>
    )
}

const PageContent = () => {
  const { currentPage } = useBook();

  const CurrentPage = pageComponents[currentPage];
  const CurrentAnimation = animationComponents[currentPage];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Background Animation */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence>
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 1 } }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="w-full h-full"
          >
            <CurrentAnimation />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Page Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="w-full h-full"
        >
          <CurrentPage />
        </motion.div>
      </AnimatePresence>

       <SidebarNav />

    </div>
  );
};


export default function Home() {
    return (
        <main className="flex h-screen w-screen items-center justify-center overflow-hidden bg-background">
             <div className="w-full h-full max-w-7xl max-h-[900px] relative">
                <BookProvider numPages={pageComponents.length}>
                    <PageContent />
                </BookProvider>
             </div>
        </main>
    );
}

    