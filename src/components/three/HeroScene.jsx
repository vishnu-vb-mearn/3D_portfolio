import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { useIsMobile } from '../../hooks/useIsMobile';

// Inner scene composed purely of basic Three.js shapes (no external model files).
function UniverseObjects({ isMobile, pointerRef }) {
  const coreGroupRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const ringThreeRef = useRef(null);

  // Gentle animations by mutating refs directly — never call setState in useFrame.
  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += safeDelta * 0.14;
      coreGroupRef.current.rotation.x = Math.sin(elapsed * 0.25) * 0.1;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += safeDelta * 0.18;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x += safeDelta * 0.12;
      ringTwoRef.current.rotation.y -= safeDelta * 0.1;
    }

    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.z -= safeDelta * 0.09;
    }

    // Subtle pointer-based camera parallax (pointerRef updated by window listener).
    const activeCamera = state.camera;
    const targetX = pointerRef.current.x * 0.55;
    const targetY = pointerRef.current.y * 0.35;
    activeCamera.position.x += (targetX - activeCamera.position.x) * safeDelta * 2.4;
    activeCamera.position.y += (targetY - activeCamera.position.y) * safeDelta * 2.4;
    activeCamera.lookAt(0, 0, 0);
  });

  const starCount = isMobile ? 850 : 2200;
  const ringScale = isMobile ? 0.85 : 1;

  return (
    <>
      {/* Balanced cosmic lighting */}
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <pointLight position={[4, 3, 5]} intensity={22} color="#22d3ee" distance={16} />
      <pointLight position={[-5, -2, 4]} intensity={18} color="#8b5cf6" distance={16} />
      <pointLight position={[1, -4, 3]} intensity={8} color="#f5c451" distance={14} />

      {/* Lightweight particle star field */}
      <Stars
        radius={45}
        depth={30}
        count={starCount}
        factor={3}
        saturation={0.25}
        fade
        speed={0.4}
      />

      {/* Central glowing core + three thin orbiting rings */}
      <group ref={coreGroupRef} position={[0, 0, -1.2]} scale={ringScale}>
        {/* Glowing central sphere */}
        <mesh>
          <sphereGeometry args={[1.05, 32, 32]} />
          <meshStandardMaterial
            color="#0c142c"
            emissive="#22d3ee"
            emissiveIntensity={0.65}
            roughness={0.25}
            metalness={0.6}
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Subtle wireframe shell around the sphere */}
        <mesh>
          <icosahedronGeometry args={[1.32, 1]} />
          <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Ring 1 — electric cyan */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[2.25, 0.018, 12, 96]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
        </mesh>

        {/* Ring 2 — restrained purple */}
        <mesh ref={ringTwoRef} rotation={[Math.PI / 3.1, -0.55, 0.3]}>
          <torusGeometry args={[2.85, 0.016, 12, 96]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
        </mesh>

        {/* Ring 3 — occasional gold highlight */}
        <mesh ref={ringThreeRef} rotation={[Math.PI / 2.05, 0.72, -0.4]}>
          <torusGeometry args={[3.45, 0.012, 12, 96]} />
          <meshBasicMaterial color="#f5c451" transparent opacity={0.34} />
        </mesh>
      </group>

      {/* Floating geometric accents */}
      <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.55}>
        <mesh position={isMobile ? [-1.9, 1.8, -1.6] : [-3.8, 1.7, -1.8]}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color="#67e8f9"
            emissive="#22d3ee"
            emissiveIntensity={0.45}
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>
      </Float>

      <Float speed={0.95} rotationIntensity={0.45} floatIntensity={0.65}>
        <mesh position={isMobile ? [2.1, -1.6, -1.8] : [3.9, -1.35, -1.6]}>
          <dodecahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#c4b5fd"
            emissive="#8b5cf6"
            emissiveIntensity={0.45}
            roughness={0.35}
            metalness={0.45}
          />
        </mesh>
      </Float>

      <Float speed={1.25} rotationIntensity={0.6} floatIntensity={0.5}>
        <mesh position={isMobile ? [1.7, 2.0, -2.2] : [3.2, 2.1, -2.4]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#f5c451"
            emissive="#f5c451"
            emissiveIntensity={0.4}
            roughness={0.28}
            metalness={0.65}
          />
        </mesh>
      </Float>
    </>
  );
}

function HeroScene({ isActive = true, onContextLost }) {
  const isMobile = useIsMobile(768);
  const pointerRef = useRef({ x: 0, y: 0 });
  const cleanupRef = useRef(null);

  // Track pointer position via window so the canvas keeps pointer-events: none
  // and never interferes with touch scrolling or hero button clicks.
  useEffect(() => {
    function handlePointerMove(event) {
      if (event.pointerType === 'touch') return;
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -((event.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = x;
      pointerRef.current.y = y;
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Clean up the WebGL context-lost listener when unmounted.
  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isActive ? 'always' : 'never'}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (event) => {
            event.preventDefault();
            onContextLost?.();
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
          cleanupRef.current = () => {
            canvas.removeEventListener('webglcontextlost', handleLost, false);
          };
        }}
      >
        <UniverseObjects isMobile={isMobile} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}

export default HeroScene;
