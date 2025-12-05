"use client";

import React, { useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

interface AnimationCanvasProps {
  onCanvasReady: (params: {
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
  }) => (() => void) | void; // Returns an optional animation loop function
}

const AnimationCanvas: React.FC<AnimationCanvasProps> = ({ onCanvasReady }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const init = useCallback(() => {
    const mountNode = mountRef.current;
    if (!mountNode) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mountNode.clientWidth / mountNode.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(mountNode.clientWidth, mountNode.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountNode.appendChild(renderer.domElement);

    const animate = onCanvasReady({ scene, camera, renderer });
    let animationFrameId: number;

    const animationLoop = () => {
      if (animate) animate();
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animationLoop);
    };

    const handleResize = () => {
      const width = mountNode.clientWidth;
      const height = mountNode.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    animationLoop();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mountNode && renderer.domElement) {
        mountNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onCanvasReady]);

  useEffect(() => {
    const cleanup = init();
    return cleanup;
  }, [init]);

  return (
    <motion.div
      ref={mountRef}
      className="absolute inset-0 w-full h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 1 } }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    />
  );
};

export default AnimationCanvas;
