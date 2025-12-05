"use client";
import React, { useCallback } from 'react';
import * as THREE from 'three';
import AnimationCanvas from './animation-canvas';

const BalatroAnimation: React.FC = () => {
  const onCanvasReady = useCallback(({ scene, camera, renderer }: { scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer }) => {
    camera.position.z = 10;
    const suits = ['♠', '♥', '♦', '♣'];
    const colors = [0xff0000, 0xffffff, 0xff0000, 0xffffff];
    const particles = new THREE.Group();
    scene.add(particles);

    const createTexture = (suit: string, color: string) => {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const context = canvas.getContext('2d')!;
        context.fillStyle = color;
        context.font = '58px serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(suit, 32, 32);
        return new THREE.CanvasTexture(canvas);
    };

    for (let i = 0; i < 200; i++) {
        const suitIndex = i % 4;
        const material = new THREE.SpriteMaterial({
            map: createTexture(suits[suitIndex], new THREE.Color(colors[suitIndex]).getStyle()),
            color: 0xffffff,
            transparent: true,
            opacity: 0.7
        });
        const sprite = new THREE.Sprite(material);
        
        sprite.position.set(
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
        );
        const scale = Math.random() * 0.5 + 0.2;
        sprite.scale.set(scale, scale, scale);

        (sprite as any).velocity = new THREE.Vector3(0, -Math.random() * 0.02 - 0.01, 0);
        particles.add(sprite);
    }
    
    return () => {
      particles.children.forEach(p => {
        const particle = p as THREE.Sprite & { velocity: THREE.Vector3 };
        particle.position.add(particle.velocity);
        if (particle.position.y < -10) {
            particle.position.y = 10;
        }
      });
      particles.rotation.y += 0.001;
    };
  }, []);

  return <AnimationCanvas onCanvasReady={onCanvasReady} />;
};

export default BalatroAnimation;
