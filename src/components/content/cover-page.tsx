import React from 'react';
import { GlassPanel } from '@/components/ui/glass-panel';
import { Button } from '@/components/ui/button';
import { useBook } from '@/hooks/use-book';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CoverPage = () => {
  const { turnPage } = useBook();
  const name = "Sarthak Tripathy";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <GlassPanel className="p-10 md:p-16 text-center max-w-3xl">
        <motion.h1
          className="font-headline text-5xl md:text-7xl text-primary font-bold flex justify-center flex-wrap"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          aria-label={name}
        >
          {name.split('').map((char, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              whileHover={{ scale: 1.2, color: '#8A2BE2', y: -5, transition: { type: 'spring', stiffness: 300 } }}
              style={{ minWidth: char === ' ' ? '0.5em' : 'auto', display: 'inline-block', cursor: 'pointer' }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-foreground mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          An Interactive Portfolio Experience
        </motion.p>
        <motion.p
          className="text-muted-foreground mt-6 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.7 }}
        >
          Crafting digital stories and immersive web applications with passion and precision. Welcome to my world.
        </motion.p>
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.9 }}
        >
          <Button size="lg" onClick={() => turnPage(1)}>
            Explore My Work <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </GlassPanel>
    </div>
  );
};

export default CoverPage;
