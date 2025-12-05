import React from 'react';
import { GlassPanel } from '@/components/ui/glass-panel';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Code, ToyBrick, HeartHandshake } from 'lucide-react';

const skills = {
  "Tech": ["React", "Next.js", "TypeScript", "Node.js", "GraphQL", "Python", "SQL", "WebGL"],
  "Tools": ["Figma", "Git", "Docker", "Vercel", "Firebase", "Blender", "Adobe CC", "Jira"],
  "Soft Skills": ["Communication", "Teamwork", "Problem Solving", "UX/UI Design", "Agile Methodologies", "Leadership"]
};

const icons = {
  "Tech": <Code />,
  "Tools": <ToyBrick />,
  "Soft Skills": <HeartHandshake />
}

const SkillTag = ({ children }: { children: React.ReactNode }) => (
  <motion.div whileHover={{ scale: 1.1, y: -2 }}>
    <Badge variant="secondary" className="text-sm py-1 px-3 bg-secondary/50 border-secondary hover:bg-accent hover:text-accent-foreground cursor-pointer">
      {children}
    </Badge>
  </motion.div>
);

const SkillsPage = () => {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <GlassPanel className="p-8 md:p-12 max-w-4xl w-full">
        <motion.h2
          className="font-headline text-4xl text-primary mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          My Arsenal
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, list], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
            >
              <h3 className="flex items-center gap-2 font-headline text-2xl text-accent mb-4">
                {icons[category as keyof typeof icons]}
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {list.map(skill => <SkillTag key={skill}>{skill}</SkillTag>)}
              </div>
            </motion.div>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
};

export default SkillsPage;
