"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useBook } from '@/hooks/use-book';

interface PageProps {
  children: React.ReactNode;
  pageIndex: number;
}

export function Page({ children, pageIndex }: PageProps) {
  const { currentPage, totalPages } = useBook();
  const rotation = pageIndex < currentPage ? -180 : 0;
  
  // The page being turned needs the highest z-index
  // Flipped pages get a progressively higher z-index
  // Future pages get a progressively lower z-index
  const zIndex = pageIndex === currentPage 
    ? totalPages 
    : pageIndex < currentPage
    ? pageIndex
    : totalPages - pageIndex;

  return (
    <motion.div
      className="absolute w-full h-full"
      style={{
        transformStyle: 'preserve-3d',
        transformOrigin: 'left center',
        zIndex: zIndex,
        backfaceVisibility: 'hidden',
      }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: rotation }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      <div className="absolute w-full h-full overflow-hidden">
        {children}
      </div>
    </motion.div>
  );
}
