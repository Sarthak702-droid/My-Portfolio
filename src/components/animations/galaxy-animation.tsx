"use client";
import React, { useCallback } from 'react';
import * as THREE from 'three';
import AnimationCanvas from './animation-canvas';

const GalaxyAnimation: React.FC = () => {
  const onCanvasReady = useCallback(({ scene, camera }: { scene: THREE.Scene, camera: THREE.PerspectiveCamera }) => {
    camera.position.z = 5;

    const vertices = [];
    for (let i = 0; i < 10000; i++) {
      const x = THREE.MathUtils.randFloatSpread(200);
      const y = THREE.MathUtils.randFloatSpread(200);
      const z = THREE.MathUtils.randFloatSpread(200);
      vertices.push(x, y, z);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.PointsMaterial({
      color: 0xE6E6FA, // Soft Lavender
      size: 0.1,
      transparent: true,
      opacity: 0.8,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);
    
    return () => {
      points.rotation.x += 0.0001;
      points.rotation.y += 0.0002;
    };
  }, []);

  return <AnimationCanvas onCanvasReady={onCanvasReady} />;
};

export default GalaxyAnimation;
