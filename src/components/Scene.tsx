import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera, Stars } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";

function GamingController({ scroll }: { scroll: number }) {
  const mesh = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.y = Math.sin(t / 2) * 0.3 + scroll * 5 + mouse.x * 0.2;
    mesh.current.rotation.x = Math.cos(t / 3) * 0.15 + mouse.y * 0.2;
    mesh.current.rotation.z = Math.sin(t / 4) * 0.05;
    mesh.current.position.y = Math.sin(t / 1.5) * 0.15 - mouse.y * 0.1;
    mesh.current.position.x = mouse.x * 0.15;
  });

  return (
    <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.5}>
      <group ref={mesh} scale={1.2}>
        {/* Main Body - Vibrant Gradient */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.2, 0.8, 0.5]} />
          <MeshDistortMaterial
            color="#6c15d4"
            speed={3}
            distort={0.15}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Body Top Plate - Glossy */}
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[2.0, 0.05, 0.45]} />
          <meshStandardMaterial
            color="#8b2cf5"
            emissive="#8b2cf5"
            emissiveIntensity={0.3}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Center LED Strip */}
        <mesh position={[0, 0.1, 0.26]}>
          <boxGeometry args={[1.2, 0.06, 0.02]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={4} />
        </mesh>

        {/* Left Grip - Neon Blue Tinted */}
        <mesh position={[-1.1, -0.4, 0]} rotation={[0, 0, 0.5]}>
          <cylinderGeometry args={[0.32, 0.28, 1.1, 32]} />
          <meshStandardMaterial
            color="#1a0a3e"
            emissive="#00f2ff"
            emissiveIntensity={0.2}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        {/* Right Grip - Neon Green Tinted */}
        <mesh position={[1.1, -0.4, 0]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.32, 0.28, 1.1, 32]} />
          <meshStandardMaterial
            color="#1a0a3e"
            emissive="#39ff14"
            emissiveIntensity={0.2}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        {/* Left Grip Accent Ring */}
        <mesh position={[-1.1, -0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.28, 0.03, 16, 32]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={3} />
        </mesh>

        {/* Right Grip Accent Ring */}
        <mesh position={[1.1, -0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.28, 0.03, 16, 32]} />
          <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={3} />
        </mesh>

        {/* D-Pad (Left side cross) */}
        <mesh position={[-0.5, 0.15, 0.27]}>
          <boxGeometry args={[0.35, 0.1, 0.04]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={1.5} metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[-0.5, 0.15, 0.27]}>
          <boxGeometry args={[0.1, 0.35, 0.04]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={1.5} metalness={0.7} roughness={0.2} />
        </mesh>

        {/* Action Buttons (Right side - 4 buttons in diamond) */}
        {/* Top - Triangle (Green) */}
        <mesh position={[0.5, 0.3, 0.27]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={3} />
        </mesh>
        {/* Right - Circle (Red) */}
        <mesh position={[0.65, 0.15, 0.27]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ff1744" emissive="#ff1744" emissiveIntensity={3} />
        </mesh>
        {/* Bottom - X (Blue) */}
        <mesh position={[0.5, 0, 0.27]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#2979ff" emissive="#2979ff" emissiveIntensity={3} />
        </mesh>
        {/* Left - Square (Pink) */}
        <mesh position={[0.35, 0.15, 0.27]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ff69b4" emissive="#ff69b4" emissiveIntensity={3} />
        </mesh>

        {/* Left Thumbstick */}
        <mesh position={[-0.2, -0.1, 0.27]}>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 32]} />
          <meshStandardMaterial color="#222" emissive="#bc13fe" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[-0.2, -0.1, 0.33]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#333" emissive="#bc13fe" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Right Thumbstick */}
        <mesh position={[0.8, -0.1, 0.27]}>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 32]} />
          <meshStandardMaterial color="#222" emissive="#00f2ff" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0.8, -0.1, 0.33]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#333" emissive="#00f2ff" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Center Logo Glow */}
        <mesh position={[0, 0.15, 0.27]}>
          <ringGeometry args={[0.06, 0.1, 32]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={2}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Shoulder Buttons (L/R) */}
        <mesh position={[-0.7, 0.45, -0.1]}>
          <boxGeometry args={[0.5, 0.08, 0.2]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={1} metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[0.7, 0.45, -0.1]}>
          <boxGeometry args={[0.5, 0.08, 0.2]} />
          <meshStandardMaterial color="#ff1744" emissive="#ff1744" emissiveIntensity={1} metalness={0.7} roughness={0.2} />
        </mesh>

        {/* Edge Glow Lines */}
        <mesh position={[0, -0.42, 0.26]}>
          <boxGeometry args={[1.8, 0.02, 0.01]} />
          <meshStandardMaterial color="#bc13fe" emissive="#bc13fe" emissiveIntensity={5} />
        </mesh>
        <mesh position={[0, 0.42, 0.26]}>
          <boxGeometry args={[1.8, 0.02, 0.01]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={5} />
        </mesh>
      </group>
    </Float>
  );
}

/* Animated orbiting neon rings around the controller */
function NeonOrbitRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.5;
      ring1.current.rotation.z = t * 0.3;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.4;
      ring2.current.rotation.x = t * 0.2;
    }
    if (ring3.current) {
      ring3.current.rotation.z = t * 0.6;
      ring3.current.rotation.y = t * 0.15;
    }
  });

  return (
    <>
      <mesh ref={ring1}>
        <torusGeometry args={[2.5, 0.015, 16, 100]} />
        <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={3} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.8, 0.012, 16, 100]} />
        <meshStandardMaterial color="#bc13fe" emissive="#bc13fe" emissiveIntensity={3} transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[3.1, 0.01, 16, 100]} />
        <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={3} transparent opacity={0.4} />
      </mesh>
    </>
  );
}

function FloatingParticles() {
  const count = 1500;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return pos;
  }, []);

  const colors = useMemo(() => {
    const cols = new Float32Array(count * 3);
    const palette = [
      [0, 0.95, 1],     // cyan
      [0.74, 0.07, 1],  // purple
      [0.22, 1, 0.08],  // green
    ];
    for (let i = 0; i < count; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)];
      cols[i * 3] = c[0];
      cols[i * 3 + 1] = c[1];
      cols[i * 3 + 2] = c[2];
    }
    return cols;
  }, []);

  const points = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    points.current.rotation.x = state.clock.getElapsedTime() * 0.01;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

export default function Scene({ scroll }: { scroll: number }) {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <SceneCamera scroll={scroll} />

        {/* Ambient base */}
        <ambientLight intensity={0.15} />

        {/* Colorful point lights */}
        <pointLight position={[5, 5, 5]} intensity={2} color="#bc13fe" distance={20} />
        <pointLight position={[-5, -3, 5]} intensity={1.5} color="#00f2ff" distance={20} />
        <pointLight position={[0, -5, -5]} intensity={1} color="#39ff14" distance={15} />
        <pointLight position={[3, 0, -3]} intensity={0.8} color="#ff1744" distance={12} />

        {/* Animated spotlight on controller */}
        <spotLight
          position={[0, 6, 3]}
          intensity={3}
          color="#ffffff"
          angle={0.4}
          penumbra={0.6}
          castShadow
        />

        <GamingController scroll={scroll} />
        <NeonOrbitRings />
        <FloatingParticles />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={1} fade speed={1.5} />

        <fog attach="fog" args={["#050505", 6, 18]} />
      </Canvas>
    </div>
  );
}

function SceneCamera({ scroll }: { scroll: number }) {
  useFrame((state) => {
    state.camera.position.z = 5 - scroll * 3;
    state.camera.position.y = scroll * 2;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}
