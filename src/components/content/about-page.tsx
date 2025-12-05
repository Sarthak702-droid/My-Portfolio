import React from 'react';
import Image from 'next/image';
import { GlassPanel } from '@/components/ui/glass-panel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const AboutPage = () => {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile-picture');

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <GlassPanel className="p-8 md:p-12 max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <motion.div
          className="md:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="font-headline text-4xl text-primary mb-4">About Me</h2>
          <p className="text-foreground mb-4">
            I am a creative developer and user experience designer with a passion for building beautiful, intuitive, and high-performance web applications. My journey into the world of code began with a fascination for how things work, and it has evolved into a career dedicated to crafting meaningful digital experiences.
          </p>
          <p className="text-muted-foreground">
            My mission is to bridge the gap between complex technology and human-centric design, creating products that are not only functional but also delightful to use. I thrive in collaborative environments and am always eager to learn new things.
          </p>
        </motion.div>
        <motion.div
          className="relative flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {profileImage && (
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary shadow-lg p-1 bg-background">
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={400}
                height={400}
                className="rounded-full object-cover"
                data-ai-hint={profileImage.imageHint}
              />
            </div>
          )}
          {/* Subtle glowing particles effect */}
          <div className="absolute w-52 h-52 rounded-full border-2 border-accent/50 animate-pulse" />
        </motion.div>
      </GlassPanel>
    </div>
  );
};

export default AboutPage;
