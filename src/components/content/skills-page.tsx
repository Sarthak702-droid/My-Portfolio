import React from 'react';
import { GlassPanel } from '@/components/ui/glass-panel';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, BarChartHorizontal, HeartHandshake } from 'lucide-react';

const skills = {
  "Data Science & ML": ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "Supervised Learning", "Unsupervised Learning"],
  "Data Analysis & Visualization": ["SQL", "Tableau", "Power BI", "Matplotlib", "Seaborn"],
  "Soft Skills": ["Problem Solving", "Communication", "Teamwork", "Agile Methodologies"]
};

const icons = {
  "Data Science & ML": <BrainCircuit />,
  "Data Analysis & Visualization": <BarChartHorizontal />,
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
              key="Data Science & ML"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:col-span-1"
            >
              <h3 className="flex items-center gap-2 font-headline text-2xl text-accent mb-4">
                {icons["Data Science & ML"]}
                Data Science & ML
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills["Data Science & ML"].map(skill => <SkillTag key={skill}>{skill}</SkillTag>)}
              </div>
            </motion.div>
            <motion.div
              key="Data Analysis & Visualization"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="md:col-span-1"
            >
              <h3 className="flex items-center gap-2 font-headline text-2xl text-accent mb-4">
                {icons["Data Analysis & Visualization"]}
                Data Analysis & Visualization
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills["Data Analysis & Visualization"].map(skill => <SkillTag key={skill}>{skill}</SkillTag>)}
              </div>
            </motion.div>
           <motion.div
              key="Soft Skills"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="md:col-span-2"
            >
              <h3 className="flex items-center gap-2 font-headline text-2xl text-accent mb-4">
                {icons["Soft Skills"]}
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills["Soft Skills"].map(skill => <SkillTag key={skill}>{skill}</SkillTag>)}
              </div>
            </motion.div>
        </div>
      </GlassPanel>
    </div>
  );
};

export default SkillsPage;
