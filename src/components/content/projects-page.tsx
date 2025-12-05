import React from 'react';
import { GlassPanel } from '@/components/ui/glass-panel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ShapeBlur from '../animations/shape-blur';

const projects = [
  {
    title: "Brain Tumor Analysis",
    description: "A deep learning model to detect and classify brain tumors from MRI scans.",
    stack: ["Python", "Machine Learning", "Deep Learning"],
    link: "https://github.com/Sarthak702-droid/Brain-Tumor-Detection",
  },
  {
    title: "Shopify Sales Dashboard",
    description: "An interactive dashboard for visualizing sales data and key performance indicators.",
    stack: ["Python", "Power Bi", "Excel"],
    link: "https://github.com/Sarthak702-droid/Shofify-sales-dashboard",
  },
  {
    title: "Video Sentiment Analysis",
    description: "Unlocking insights from video by analyzing emotions and sentiment.",
    stack: ["Machine Learning", "Deep Learning"],
    link: "https://github.com/Sarthak702-droid/video-sentiment-analysis",
  },
  {
    title: "Apex",
    description: "A cutting-edge project. (You can add a more detailed description here!)",
    stack: ["NodeJs", "TypeScript"],
    link: "https://github.com/Sarthak702-droid/Apex",
  },
];

const ProjectCard = ({ project }: { project: {title: string, description: string, stack: string[], imageId?: string, link?: string} }) => {
  const image = project.imageId ? PlaceHolderImages.find(p => p.id === project.imageId) : null;
  
  return (
    <div className="relative w-full h-full group">
      <div className="absolute inset-0.5 bg-background/50 rounded-lg z-10">
        <ShapeBlur 
            variation={0}
            shapeSize={0.5}
            roundness={0.2}
            borderSize={0.05}
            circleSize={0.5}
            circleEdge={1}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>
      <motion.div whileHover={{ y: -10, scale: 1.02 }} className="w-full h-full relative z-20">
        <Card className="bg-background/70 backdrop-blur-sm border-white/10 w-full h-full flex flex-col shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-primary">{project.title}</CardTitle>
            <CardDescription className="text-muted-foreground">{project.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
              </div>
            </div>
            {project.link && <Button asChild className="w-full">
                <a href={project.link} target="_blank" rel="noopener noreferrer">Open Case Study</a>
            </Button>}
          </CardContent>
        </Card>
      </motion.div>
    </div>
)};

const ProjectsPage = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 md:pl-24 lg:pl-72 overflow-y-auto">
      <motion.h2
          className="font-headline text-4xl text-primary mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
      >
        Featured Work
      </motion.h2>
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
