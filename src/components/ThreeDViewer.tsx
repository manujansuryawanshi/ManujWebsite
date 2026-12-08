"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/Addons.js";
import { OrbitControls, Html, Environment, ContactShadows, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { SocialIcons } from "./SocialIcons";

interface ModelProps {
  url: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

function Model({ url, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }: ModelProps) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useFrame((state, delta) => {
    if (groupRef.current && isPlaying) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      <primitive object={scene} dispose={null} />
    </group>
  );
}

useGLTF.preload("/models/island.glb");

export function ThreeDViewer() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleFullscreen = () => {
    if (canvasRef.current) {
      if (!isFullscreen) {
        canvasRef.current.requestFullscreen().catch(console.error);
      } else {
        document.exitFullscreen().catch(console.error);
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  return (
    <section
      id="3d-showcase"
      className="section-padding relative"
      aria-labelledby="3d-title"
    >
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[var(--color-accent-secondary)]/10 text-[var(--color-accent-secondary)] text-sm font-medium mb-4">
            Interactive 3D
          </span>
          <h2 id="3d-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            3D Website <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg">
            Explore the interactive 3D island environment built for the portfolio website.
            Drag to rotate, scroll to zoom. Built with React Three Fiber & Three.js.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div
            ref={canvasRef}
            className="relative rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] aspect-[16/9] md:aspect-[4/3]"
            style={{ minHeight: "500px" }}
          >
            <Canvas
              camera={{ position: [0, 8, 15], fov: 50 }}
              gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
              className="w-full h-full"
            >
              <color attach="background" args={["#0a0a0f"]} />
              <fog attach="fog" args={["#0a0a0f", 5, 50]} />

              <Environment
                preset="city"
                background={false}
                ground={false}
              />

              <directionalLight
                position={[10, 20, 10]}
                intensity={2}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-near={0.1}
                shadow-camera-far={50}
                shadow-camera-left={-20}
                shadow-camera-right={20}
                shadow-camera-top={20}
                shadow-camera-bottom={-20}
              />
              <directionalLight position={[-10, 10, -10]} intensity={1} />
              <ambientLight intensity={0.5} />

              <Model url="/models/island.glb" position={[0, -1, 0]} scale={1.5} />
              <Model url="/models/ui_kit.glb" position={[3, 1, -2]} scale={0.5} rotation={[0, -0.5, 0]} />
              <Model url="/models/indicator.glb" position={[-3, 0.5, 3]} scale={2} rotation={[0, 1, 0]} />

              <ContactShadows
                position={[0, -1.5, 0]}
                opacity={0.3}
                scale={10}
                blur={2}
                far={20}
              />

              <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                autoRotate={autoRotate}
                autoRotateSpeed={0.5}
                minPolarAngle={0}
                maxPolarAngle={Math.PI / 2}
                minDistance={5}
                maxDistance={40}
                target={[0, 0, 0]}
              />
            </Canvas>

            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[var(--color-bg-primary)]/80 backdrop-blur-md rounded-lg border border-[var(--color-border-subtle)]">
              <div className="flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
                <span className="flex items-center gap-1">
                  <SocialIcons.Mouse className="w-4 h-4" aria-hidden="true" />
                  Drag to rotate
                </span>
                <span className="flex items-center gap-1">
                  <SocialIcons.RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Scroll to zoom
                </span>
                <span className="flex items-center gap-1">
                  <SocialIcons.Play className="w-4 h-4" aria-hidden="true" />
                  Auto-rotate: {autoRotate ? "On" : "Off"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAutoRotate(!autoRotate)}
                  className="px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] text-sm font-medium transition-all focus-visible flex items-center gap-1"
                  aria-label={autoRotate ? "Pause auto-rotation" : "Resume auto-rotation"}
                >
                  {autoRotate ? <SocialIcons.Pause className="w-4 h-4" /> : <SocialIcons.Play className="w-4 h-4" />}
                  <span>{autoRotate ? "Pause" : "Play"}</span>
                </button>
                <button
                  onClick={handleFullscreen}
                  className="px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] text-sm font-medium transition-all focus-visible flex items-center gap-1"
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                >
                  {isFullscreen ? <SocialIcons.Minimize2 className="w-4 h-4" /> : <SocialIcons.Maximize2 className="w-4 h-4" />}
                  <span className="hidden sm:inline">{isFullscreen ? "Exit FS" : "Fullscreen"}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-accent-secondary)]/20 via-transparent to-[var(--color-accent-quaternary)]/20 rounded-[var(--radius-xl)] blur-3xl -z-10 opacity-50 animate-pulse-glow" aria-hidden="true" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { title: "Island Environment", desc: "Main 3D island scene with procedural terrain, vegetation, and atmospheric lighting. Optimized for real-time WebGL rendering.", tech: "Three.js, GLTF, Draco compression" },
            { title: "UI Kit Components", desc: "Reusable 3D UI elements: panels, buttons, indicators, and data visualizations designed for spatial interfaces.", tech: "React Three Fiber, Drei" },
            { title: "Interaction System", desc: "Orbit controls with auto-rotate, zoom constraints, and fullscreen support. Touch-friendly for mobile devices.", tech: "OrbitControls, Pointer Events" },
          ].map((item, index) => (
            <div
              key={item.title}
              className="p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-primary)]/30 transition-all"
            >
              <h4 className="font-bold text-[var(--color-text-primary)] mb-2">{item.title}</h4>
              <p className="text-[var(--color-text-secondary)] text-sm mb-3">{item.desc}</p>
              <span className="text-xs text-[var(--color-text-muted)]">{item.tech}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}