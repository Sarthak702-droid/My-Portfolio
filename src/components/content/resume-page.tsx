import React from 'react';
import { GlassPanel } from '@/components/ui/glass-panel';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const experience = [
  {
    role: "Senior Frontend Developer",
    company: "Tech Innovators Inc.",
    period: "2020 - Present",
    description: "Led the development of a new design system and spearheaded the migration to Next.js, improving performance by 40%.",
  },
  {
    role: "Mid-Level Developer",
    company: "Creative Solutions",
    period: "2018 - 2020",
    description: "Developed and maintained client websites, focusing on responsive design and accessibility standards.",
  },
  {
    role: "Junior Developer",
    company: "Digital Starters",
    period: "2016 - 2018",
    description: "Assisted in building interactive web features and learned agile development methodologies.",
  },
];

const education = {
    degree: "B.S. in Computer Science",
    university: "University of Technology",
    period: "2012 - 2016"
}

const TimelineItem = ({ item, isLast }: { item: typeof experience[0], isLast: boolean }) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div className="w-4 h-4 rounded-full bg-primary" />
      {!isLast && <div className="w-px h-full bg-border" />}
    </div>
    <div className="pb-8">
      <p className="font-bold text-lg text-foreground">{item.role}</p>
      <p className="text-sm text-accent">{item.company} &bull; {item.period}</p>
      <p className="mt-2 text-muted-foreground">{item.description}</p>
    </div>
  </div>
);

const ResumePage = () => {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <GlassPanel className="p-8 md:p-12 max-w-4xl w-full overflow-y-auto max-h-[90%]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-between items-center mb-8"
        >
          <h2 className="font-headline text-4xl text-primary">My Journey</h2>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download CV
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-2"
          >
            <h3 className="font-headline text-2xl text-accent mb-4">Experience</h3>
            <div>
              {experience.map((item, index) => (
                <TimelineItem key={item.company} item={item} isLast={index === experience.length - 1} />
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h3 className="font-headline text-2xl text-accent mb-4">Education</h3>
             <div className="flex gap-4">
                <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-primary" />
                </div>
                <div>
                    <p className="font-bold text-lg text-foreground">{education.degree}</p>
                    <p className="text-sm text-accent">{education.university} &bull; {education.period}</p>
                </div>
            </div>
          </motion.div>
        </div>
      </GlassPanel>
    </div>
  );
};

export default ResumePage;
