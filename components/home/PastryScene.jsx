"use client";

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center } from "@react-three/drei";

function Macaron({ color, fillingColor, position, rotationSpeed = 0.5, scale = 1, scrollRef }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const scroll = scrollRef.current;
    const time = state.clock.getElapsedTime();

    // Scroll-based rotation & positioning
    groupRef.current.rotation.y = scroll * Math.PI * 3 + time * 0.15 * rotationSpeed;
    groupRef.current.rotation.x = scroll * Math.PI * 0.45 + Math.sin(time * 0.5) * 0.15;
    
    // Idle hovering drift
    groupRef.current.position.y = position[1] + Math.sin(time * 0.8) * 0.12;
    // Horizontal drift based on scroll
    groupRef.current.position.x = position[0] - scroll * 1.8;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Top Shell */}
      <mesh position={[0, 0.18, 0]} scale={[1, 0.42, 1]} castShadow receiveShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* Macaron Feet / Crust texture */}
      <mesh position={[0, 0.05, 0]} scale={[1.02, 0.06, 1.02]}>
        <torusGeometry args={[0.92, 0.07, 16, 48]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>

      {/* Cream Filling */}
      <mesh position={[0, 0, 0]} scale={[0.96, 0.16, 0.96]} castShadow>
        <cylinderGeometry args={[1, 1, 1, 32]} />
        <meshStandardMaterial
          color={fillingColor}
          roughness={0.75}
          bumpScale={0.05}
        />
      </mesh>

      {/* Bottom Crust / Feet */}
      <mesh position={[0, -0.05, 0]} scale={[1.02, 0.06, 1.02]}>
        <torusGeometry args={[0.92, 0.07, 16, 48]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>

      {/* Bottom Shell */}
      <mesh position={[0, -0.18, 0]} scale={[1, 0.42, 1]} castShadow receiveShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
        />
      </mesh>
    </group>
  );
}

export default function PastryScene() {
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        scrollRef.current = window.scrollY / totalHeight;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ background: "transparent", pointerEvents: "none" }}
    >
      {/* Studio Lighting */}
      <ambientLight intensity={1.8} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-5, 5, -5]} intensity={1.5} color="#FAF6EE" />
      <spotLight
        position={[2, 5, 2]}
        angle={0.3}
        penumbra={1}
        intensity={3}
        color="#F7E4B3"
      />

      <Center>
        {/* Main Caramel Macaron */}
        <Macaron
          color="#C58B54"
          fillingColor="#FAF6EE"
          position={[0.8, 0, 0]}
          rotationSpeed={0.8}
          scale={1.3}
          scrollRef={scrollRef}
        />

        {/* Small Pistachio Macaron Floating in Background */}
        <Macaron
          color="#A8C3A0"
          fillingColor="#452A1C"
          position={[-1.8, 1.2, -1.5]}
          rotationSpeed={0.4}
          scale={0.75}
          scrollRef={scrollRef}
        />
      </Center>
    </Canvas>
  );
}
