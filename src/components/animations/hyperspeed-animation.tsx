"use client";
import React, { useCallback } from 'react';
import * as THREE from 'three';
import AnimationCanvas from './animation-canvas';

const HyperspeedAnimation: React.FC = () => {
  const onCanvasReady = useCallback(({ scene, camera }: { scene: THREE.Scene, camera: THREE.PerspectiveCamera }) => {
    camera.position.z = 1;
    const starGeo = new THREE.BufferGeometry();
    const starVertices = [];

    for (let i = 0; i < 6000; i++) {
      const x = Math.random() * 600 - 300;
      const y = Math.random() * 600 - 300;
      const z = Math.random() * 600 - 300;
      starVertices.push(x, y, z);
    }

    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    
    const sprite = new THREE.TextureLoader().load('/star.png'); // You'd need a star texture
    const starMaterial = new THREE.PointsMaterial({
      color: 0xE6E6FA,
      size: 0.7,
      map: sprite,
      transparent: true,
    });

    const stars = new THREE.Points(starGeo, starMaterial);
    scene.add(stars);

    const positions = starGeo.attributes.position.array as Float32Array;

    return () => {
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 2] += 2; // z position
            if (positions[i + 2] > 200) {
                positions[i + 2] = -200;
            }
        }
        starGeo.attributes.position.needsUpdate = true;
        stars.rotation.z += 0.002;
    };
  }, []);

  return <AnimationCanvas onCanvasReady={onCanvasReady} />;
};

export default HyperspeedAnimation;
