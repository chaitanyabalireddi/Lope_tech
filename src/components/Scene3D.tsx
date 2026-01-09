import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, Box, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

const FloatingShape = ({ position, color, speed = 1, distort = 0.3, scale = 1, shape = "sphere" }: {
  position: [number, number, number];
  color: string;
  speed?: number;
  distort?: number;
  scale?: number;
  shape?: "sphere" | "torus" | "box" | "icosahedron";
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15 * speed;
    }
  });

  const ShapeComponent = useMemo(() => {
    switch (shape) {
      case "torus":
        return <Torus args={[1, 0.4, 16, 32]} />;
      case "box":
        return <Box args={[1.5, 1.5, 1.5]} />;
      case "icosahedron":
        return <Icosahedron args={[1, 1]} />;
      default:
        return <Sphere args={[1, 64, 64]} />;
    }
  }, [shape]);

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {ShapeComponent.props.children || <Sphere args={[1, 64, 64]} />}
        <MeshDistortMaterial
          color={color}
          roughness={0.1}
          metalness={0.8}
          distort={distort}
          speed={2}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
};

const GlowingSphere = ({ position, color, scale = 1 }: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
};

const Scene3D = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#D9A003" />
      <pointLight position={[10, -10, 5]} intensity={0.5} color="#D9A003" />

      {/* Main floating shapes - positioned to sides to avoid center text */}
      <FloatingShape position={[-6, 2, -2]} color="#D9A003" speed={0.8} distort={0.3} scale={1.2} />
      <FloatingShape position={[6, -1, -3]} color="#D9A003" speed={1.2} distort={0.2} scale={0.9} shape="icosahedron" />
      <FloatingShape position={[-5.5, -2, -1]} color="#D9A003" speed={0.6} distort={0.25} scale={0.7} shape="torus" />
      <FloatingShape position={[5.5, 2, -4]} color="#D9A003" speed={1} distort={0.2} scale={0.6} />
      
      {/* Glowing accent spheres - positioned to sides */}
      <GlowingSphere position={[6, 3, -5]} color="#D9A003" scale={0.4} />
      <GlowingSphere position={[-6, -1, -4]} color="#D9A003" scale={0.3} />
      <GlowingSphere position={[-5.5, -3, -3]} color="#D9A003" scale={0.25} />
    </Canvas>
  );
};

export default Scene3D;
