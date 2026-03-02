'use client';
import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import './SnowGlobe.css';

interface ParticleProps {
  count?: number;
}

const SnowParticles: React.FC<ParticleProps> = ({ count = 1000 }) => {
  const meshRef = useRef<THREE.Points>(null);

  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 4;
      positions[i + 1] = Math.random() * 4 - 2;
      positions[i + 2] = (Math.random() - 0.5) * 4;

      velocities[i] = (Math.random() - 0.5) * 0.02;
      velocities[i + 1] = -Math.random() * 0.05 - 0.01;
      velocities[i + 2] = (Math.random() - 0.5) * 0.02;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.userData.velocities = velocities;
    return geometry;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#ffffff',
        size: 0.05,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.8
      }),
    []
  );

  useFrame(() => {
    if (!meshRef.current) return;

    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
    const velocities = meshRef.current.geometry.userData.velocities as Float32Array;

    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += velocities[i];
      positions[i + 1] += velocities[i + 1];
      positions[i + 2] += velocities[i + 2];

      if (positions[i + 1] < -2) {
        positions[i + 1] = 4;
        positions[i] = (Math.random() - 0.5) * 4;
        positions[i + 2] = (Math.random() - 0.5) * 4;
      }
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return <points ref={meshRef} geometry={particleGeometry} material={material} />;
};

const GlobeScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#e8f4f8"
          transparent={true}
          opacity={0.3}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>

      <mesh position={[0, -0.8, 0]}>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshStandardMaterial color="#d4e8f0" transparent={true} opacity={0.2} roughness={0.8} />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.6, 128, 128]} />
        <meshStandardMaterial
          color="#b0e0ff"
          transparent={true}
          opacity={0.05}
          wireframe={false}
          side={THREE.BackSide}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      <group position={[0, -0.9, 0]}>
        <mesh position={[-0.4, 0, 0]}>
          <capsuleGeometry args={[0.15, 0.8]} />
          <meshStandardMaterial color="#f4b083" roughness={0.7} />
        </mesh>

        <mesh position={[0.4, 0, 0]}>
          <capsuleGeometry args={[0.15, 0.8]} />
          <meshStandardMaterial color="#f4b083" roughness={0.7} />
        </mesh>

        <mesh position={[-0.15, 0.5, 0]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#f4b083" roughness={0.7} />
        </mesh>

        <mesh position={[0.15, 0.5, 0]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#f4b083" roughness={0.7} />
        </mesh>

        <mesh position={[0, 0.9, 0]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#ffdbac" roughness={0.5} />
        </mesh>
      </group>

      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[1.8, 2, 0.3, 32]} />
        <meshStandardMaterial color="#d4a574" metalness={0.3} roughness={0.6} />
      </mesh>

      <SnowParticles count={500} />
    </group>
  );
};

const CameraController: React.FC = () => {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.z = 3;
    camera.position.y = 0.5;
  }, [camera]);

  return null;
};

export const SnowGlobe: React.FC = () => {
  return (
    <div className="snowglobe-container">
      <Canvas
        className="snowglobe-canvas"
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0.5, 3], fov: 50 }}
      >
        <ambientLight intensity={0.7} color="#ffffff" />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-5, 3, 5]} intensity={0.5} color="#4cd3a1" />
        <pointLight position={[5, 3, -5]} intensity={0.5} color="#ff8a65" />

        <CameraController />
        <GlobeScene />

        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={2}
        />
      </Canvas>
    </div>
  );
};

export default SnowGlobe;
