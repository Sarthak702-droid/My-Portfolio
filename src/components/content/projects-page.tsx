import React from 'react';
import { GlassPanel } from '@/components/ui/glass-panel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const projects = [
  {
    title: "Brain Tumor Analysis",
    description: "A deep learning model to detect and classify brain tumors from MRI scans.",
    stack: ["Python", "Machine Learning", "Deep Learning"],
    image: "https://images.unsplash.com/photo-1624453009927-1f198150a113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGJyYWluJTIwbXJpfGVufDB8fHx8MTY3ODg5OTYyMg&ixlib=rb-4.0.3&q=80&w=1080",
    imageHint: "brain MRI",
    link: "https://github.com/Sarthak702-droid/Brain-Tumor-Detection"
  },
  {
    title: "Project Beta",
    description: "A real-time collaborative whiteboard application using WebSockets.",
    stack: ["React", "Node.js", "Socket.IO"],
    image: "https://picsum.photos/seed/202/600/400",
    imageHint: "application interface"
  },
  {
    title: "Project Gamma",
    description: "A data visualization dashboard for financial analytics.",
    stack: ["D3.js", "Python", "Flask"],
    image: "https://picsum.photos/seed/203/600/400",
    imageHint: "dashboard chart"
  },
  {
    title: "Project Delta",
    description: "A mobile-first social media app for niche communities.",
    stack: ["React Native", "Firebase"],
    image: "https://picsum.photos/seed/204/600/400",
    imageHint: "mobile app"
  },
];

const ProjectCard = ({ project }: { project: typeof projects[0] }) => (
  <motion.div whileHover={{ y: -10, rotateX: 10, scale: 1.05 }} className="w-full h-full" style={{ perspective: 1000 }}>
    <Card className="bg-background/50 backdrop-blur-sm border-white/10 w-full h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-primary">{project.title}</CardTitle>
        <CardDescription className="text-muted-foreground">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div>
           <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4">
            <Image src={project.image} alt={project.title} layout="fill" objectFit="cover" data-ai-hint={project.imageHint} />
           </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.stack.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
          </div>
        </div>
        <Button asChild className="w-full">
            <a href={project.link} target="_blank" rel="noopener noreferrer">Open Case Study</a>
        </Button>
      </CardContent>
    </Card>
  </motion.div>
);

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
