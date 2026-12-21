import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Procedural PCB geometry generation
const generatePCBGeometry = () => {
  const boardGeometry = new THREE.BoxGeometry(5, 0.16, 3.2);
  const boardMaterial = new THREE.MeshStandardMaterial({
    color: '#0b3324',
    metalness: 0.35,
    roughness: 0.55,
  });

  // Component definitions with more variety
  const components = [
    // Main MCU
    { position: [-1.25, 0.18, 0], size: [0.9, 0.35, 0.9], color: '#111827', type: 'mcu', label: 'ESP32-S3' },
    // Power Management
    { position: [1.1, 0.17, -0.5], size: [1.25, 0.3, 0.8], color: '#163b35', type: 'power', label: 'PMIC' },
    // Wireless Module
    { position: [0.2, 0.16, 0.85], size: [0.55, 0.26, 0.55], color: '#243247', type: 'radio', label: 'LoRa' },
    // Sensor
    { position: [-1.9, 0.13, -0.9], size: [0.35, 0.2, 0.5], color: '#243247', type: 'sensor', label: 'IMU' },
    // Flash Memory
    { position: [1.85, 0.13, 0.95], size: [0.4, 0.2, 0.45], color: '#243247', type: 'memory', label: 'Flash' },
    // Additional components
    { position: [-0.8, 0.15, -1.1], size: [0.4, 0.2, 0.4], color: '#1a2a3a', type: 'connector', label: 'USB-C' },
    { position: [1.5, 0.15, -1.1], size: [0.35, 0.2, 0.35], color: '#1a2a3a', type: 'crystal', label: 'XTAL' },
    { position: [-1.5, 0.15, 1.1], size: [0.3, 0.2, 0.3], color: '#1a2a3a', type: 'regulator', label: 'LDO' },
  ];

  // Traces
  const traces = [];
  for (let i = -1.8; i <= 1.8; i += 0.4) {
    traces.push({
      position: [i, 0.015, 0.15],
      size: [0.035, 0.025, 1.9],
      color: '#00e5ff'
    });
  }
  traces.push({
    position: [0, 0.03, -1.35],
    size: [3.8, 0.035, 0.035],
    color: '#10b981'
  });
  traces.push({
    position: [0, 0.03, 1.35],
    size: [3.8, 0.035, 0.035],
    color: '#10b981'
  });

  // Via holes
  const vias = [];
  for (let x = -2; x <= 2; x += 0.5) {
    for (let z = -1.2; z <= 1.2; z += 0.4) {
      if (Math.random() > 0.3) {
        vias.push({ position: [x, 0.08, z], radius: 0.025 });
      }
    }
  }

  return { boardGeometry, boardMaterial, components, traces, vias };
};

const pcbData = generatePCBGeometry();

function CircuitBoard() {
  const boardRef = useRef();
  const { scene } = useThree();
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta;
    if (boardRef.current) {
      boardRef.current.rotation.y += delta * 0.08;
      // Subtle floating animation
      boardRef.current.position.y = Math.sin(timeRef.current * 0.5) * 0.02;
    }
  });

  return (
    <group ref={boardRef} rotation={[-0.15, 0, 0]}>
      {/* Main Board */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[5, 0.16, 3.2]} />
        <meshStandardMaterial color="#0b3324" metalness={0.35} roughness={0.55} />
      </mesh>

      {/* Board Edge Highlight */}
      <mesh position={[0, 0.005, 0]}>
        <boxGeometry args={[5.02, 0.02, 3.22]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.15} />
      </mesh>

      {/* Components */}
      {pcbData.components.map((component) => (
        <ComponentMesh key={component.label} {...component} />
      ))}

      {/* Traces */}
      {pcbData.traces.map((trace, i) => (
        <mesh key={`trace-${i}`} position={trace.position}>
          <boxGeometry args={trace.size} />
          <meshBasicMaterial color={trace.color} transparent opacity={0.8} />
        </mesh>
      ))}

      {/* Vias */}
      {pcbData.vias.map((via, i) => (
        <mesh key={`via-${i}`} position={via.position}>
          <cylinderGeometry args={[via.radius, via.radius, 0.16, 8]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.4} />
        </mesh>
      ))}

      {/* Mounting Holes */}
      {[-2.2, 2.2].map((x) => [-1.4, 1.4].map((z) => (
        <mesh key={`mount-${x}-${z}`} position={[x, 0.08, z]}>
          <cylinderGeometry args={[0.12, 0.12, 0.16, 12]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.5} roughness={0.4} />
        </mesh>
      )))}
    </group>
  );
}

function ComponentMesh({ position, size, color, type, label }) {
  const meshRef = useRef();
  const { scene } = useThree();
  const [hovered, setHovered] = React.useState(false);

  useFrame(() => {
    if (meshRef.current) {
      // Subtle component animation based on type
      if (type === 'mcu') {
        meshRef.current.scale.y = 1 + Math.sin(performance.now() * 0.002) * 0.01;
      }
    }
  });

  const componentColors = {
    mcu: '#0d1b2a',
    power: '#0f2a25',
    radio: '#1a2a3a',
    sensor: '#1a2a3a',
    memory: '#1a2a3a',
    connector: '#152535',
    crystal: '#152535',
    regulator: '#152535'
  };

  const accentColors = {
    mcu: '#00e5ff',
    power: '#10b981',
    radio: '#fbbf24',
    sensor: '#d946ef',
    memory: '#00e5ff',
    connector: '#67f0ff',
    crystal: '#fbbf24',
    regulator: '#10b981'
  };

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        receiveShadow
      >
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={componentColors[type] || color}
          metalness={0.65}
          roughness={0.3}
          emissive={hovered ? accentColors[type] : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Component Accent */}
      <mesh position={[0, size[1] / 2 + 0.01, 0]}>
        <boxGeometry args={[size[0] * 0.9, 0.02, size[2] * 0.9]} />
        <meshBasicMaterial color={accentColors[type] || '#00e5ff'} transparent opacity={hovered ? 0.6 : 0.3} />
      </mesh>

      {/* Label */}
      <Html position={[0, size[1] / 2 + 0.08, 0]} center>
        <span className="text-xs font-mono text-neon-cyan/70 whitespace-nowrap transition-opacity duration-300" style={{ opacity: hovered ? 1 : 0 }}>
          {label}
        </span>
      </Html>
    </group>
  );
}

function ParticleField() {
  const particles = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 100; i++) {
      positions.push([
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4 + 1,
        (Math.random() - 0.5) * 6
      ]);
    }
    return positions;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <float32BufferAttribute attach="attributes-position" count={particles.length} itemSize={3} array={new Float32Array(particles.flat())} />
      </bufferGeometry>
      <pointsMaterial
        color="#00e5ff"
        size={0.02}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function PCBMotherboardScene({ className = '', style = {} }) {
  return (
    <Canvas
      camera={{ position: [0, 2.8, 6], fov: 42 }}
      dpr={[1, 1.5]}
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      shadows
      gl={{ preserveDrawingBuffer: true, antialias: true }}
    >
      <color attach="background" args={['#050510']} />
      <fog attach="fog" args={['#050510', 5, 15]} />

      {/* Lighting */}
      <ambientLight intensity={1.2} color="#1a1a3e" />
      <directionalLight position={[5, 10, 5]} intensity={2} color="#ffffff" castShadow>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.1, 50]} />
      </directionalLight>
      <pointLight position={[3, 5, 4]} intensity={25} color="#00e5ff" />
      <pointLight position={[-4, 3, -3]} intensity={15} color="#10b981" />
      <pointLight position={[0, 8, 0]} intensity={10} color="#ffffff" />

      {/* Scene Objects */}
      <CircuitBoard />
      <ParticleField />

      {/* Stars background */}
      <Stars radius={50} depth={100} count={2000} factor={4} saturation={0} color="#00e5ff" opacity={0.3} />

      {/* Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.3}
        minPolarAngle={0.3}
        maxPolarAngle={1.8}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}

// Export a simpler version for hero background
export function PCBMotherboardHero() {
  return (
    <Canvas
      camera={{ position: [0, 2.5, 5.5], fov: 45 }}
      dpr={[1, 1.5]}
      style={{ width: '100%', height: '100%' }}
      shadows
      gl={{ preserveDrawingBuffer: true, antialias: true }}
    >
      <color attach="background" args={['#050510']} />
      <fog attach="fog" args={['#050510', 3, 12]} />

      <ambientLight intensity={1.4} color="#1a1a3e" />
      <directionalLight position={[5, 10, 5]} intensity={2} color="#ffffff" castShadow>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.1, 50]} />
      </directionalLight>
      <pointLight position={[3, 5, 4]} intensity={35} color="#00e5ff" />
      <pointLight position={[-4, 2, -3]} intensity={20} color="#10b981" />

      <CircuitBoard />
      <ParticleField />
      <Stars radius={40} depth={80} count={1500} factor={4} saturation={0} color="#00e5ff" opacity={0.2} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={0.2}
        maxPolarAngle={1.6}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}