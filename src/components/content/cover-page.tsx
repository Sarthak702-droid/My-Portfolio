import React from 'react';
import { GlassPanel } from '@/components/ui/glass-panel';
import { Button } from '@/components/ui/button';
import { useBook } from '@/hooks/use-book';
import { motion } from 'framer-motion';

const CoverPage = () => {
  const { turnPage } = useBook();

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <GlassPanel className="p-10 md:p-16 text-center max-w-2xl">
        <motion.h1
          className="font-headline text-5xl md:text-7xl text-primary font-bold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          FolioVerse
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-foreground mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          An Interactive Portfolio Experience
        </motion.p>
        <motion.p
          className="text-muted-foreground mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Crafting digital stories and immersive web applications with passion and precision. Welcome to my world.
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-8 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Button size="lg" onClick={() => turnPage(3)}>View Work</Button>
          <Button size="lg" variant="outline" onClick={() => turnPage(1)}>About Me</Button>
          <Button size="lg" variant="outline" onClick={() => turnPage(5)}>Contact</Button>
        </motion.div>
      </GlassPanel>
    </div>
  );
};

export default CoverPage;
