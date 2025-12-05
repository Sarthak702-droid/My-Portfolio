"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BookProvider, useBook } from '@/hooks/use-book';
import { Button } from '@/components/ui/button';
import { Page } from './page';

interface BookWrapperProps {
  pages: React.ReactNode[];
  animations: React.ReactNode[];
}

const BookContent = ({ pages, animations }: BookWrapperProps) => {
  const { currentPage, totalPages, turnNext, turnPrev, isFlipping } = useBook();

  return (
    <>
      {/* Background Animations */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence>
          {React.cloneElement(animations[currentPage] as React.ReactElement, {
            key: currentPage,
          })}
        </AnimatePresence>
      </div>
      
      {/* Spine Shadow */}
      <div className="absolute left-1/2 top-0 bottom-0 w-4 bg-black/50 -translate-x-1/2 shadow-2xl blur-md" />

      {/* Pages */}
      <div className="relative w-full h-full">
        {pages.map((pageContent, index) => (
          <Page key={index} pageIndex={index}>
            {pageContent}
          </Page>
        ))}
      </div>

      {/* Navigation */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-primary-foreground/50 hover:text-primary-foreground hover:bg-white/10 disabled:opacity-30"
        onClick={turnPrev}
        disabled={currentPage === 0 || isFlipping}
        aria-label="Previous Page"
      >
        <ChevronLeft className="w-8 h-8" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-primary-foreground/50 hover:text-primary-foreground hover:bg-white/10 disabled:opacity-30"
        onClick={turnNext}
        disabled={currentPage === totalPages - 1 || isFlipping}
        aria-label="Next Page"
      >
        <ChevronRight className="w-8 h-8" />
      </Button>
    </>
  );
}

export function BookWrapper(props: BookWrapperProps) {
  return (
    <div className="w-[90vw] h-[80vh] max-w-7xl max-h-[900px] relative transform-style-3d">
      <BookProvider numPages={props.pages.length}>
        <BookContent {...props} />
      </BookProvider>
    </div>
  );
}
