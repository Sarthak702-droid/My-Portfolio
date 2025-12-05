"use client";
import React, { useCallback } from 'react';
import * as THREE from 'three';
import AnimationCanvas from './animation-canvas';

const ColorBendsAnimation: React.FC = () => {
  const onCanvasReady = useCallback(({ scene, camera, renderer }: { scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer }) => {
    camera.position.z = 1;

    const fragmentShader = `
      uniform float time;
      uniform vec2 resolution;

      void main() {
        vec2 uv = gl_FragCoord.xy / resolution.xy;
        float color = 0.0;
        
        color += sin(uv.x * 5.0 + time * 0.5) * 0.5 + 0.5;
        color += sin(uv.y * 5.0 + time * 0.3) * 0.5 + 0.5;
        color += sin((uv.x + uv.y) * 8.0 + time * 0.6) * 0.5 + 0.5;
        color *= 0.33;

        gl_FragColor = vec4(
          sin(color * 3.14 + 1.0) * 0.5 + 0.2, // R: Deep Indigo hint
          sin(color * 3.14 + 2.0) * 0.2 + 0.1, // G
          sin(color * 3.14 + 0.0) * 0.5 + 0.5, // B: Lavender hint
          1.0
        );
      }
    `;

    const uniforms = {
      time: { value: 1.0 },
      resolution: { value: new THREE.Vector2() },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      fragmentShader,
      uniforms,
    });

    scene.add(new THREE.Mesh(geometry, material));

    const onResize = (renderer: THREE.WebGLRenderer) => {
        uniforms.resolution.value.x = renderer.domElement.width;
        uniforms.resolution.value.y = renderer.domElement.height;
    };
    onResize(renderer);
    window.addEventListener('resize', () => onResize(renderer));

    return () => {
      uniforms.time.value += 0.01;
    };
  }, []);

  return <AnimationCanvas onCanvasReady={onCanvasReady} />;
};

export default ColorBendsAnimation;
