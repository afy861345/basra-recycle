import { Canvas } from '@react-three/fiber';
import { Suspense, useRef, useState } from 'react';
import * as THREE from 'three';
import { Decal, Float, OrbitControls, View, useTexture } from '@react-three/drei';

const Ball = (props) => {
  const [decal] = useTexture([props.imgUrl]);

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#fff8eb"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={2}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ technologies }) => {
  const [orbitEnabled, setOrbitEnabled] = useState(true);
  const startPos = useRef({ x: 0, y: 0 });

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      startPos.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      setOrbitEnabled(true);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length !== 1) return;
    const dx = Math.abs(e.touches[0].clientX - startPos.current.x);
    const dy = Math.abs(e.touches[0].clientY - startPos.current.y);

    // If the finger moves mostly vertically, release OrbitControls so page scroll wins
    if (dy > dx && dy > 8) {
      setOrbitEnabled(false);
    }
  };

  const handleTouchEnd = () => {
    setOrbitEnabled(true);
  };

  return (
    <div
      className="relative touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: 'low-power' }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          touchAction: 'pan-y',
        }}
      >
        <View.Port />
        <OrbitControls
          enabled={orbitEnabled}
          enableZoom={false}
          enablePan={false}
          touches={{
            ONE: THREE.TOUCH.ROTATE,
            TWO: THREE.TOUCH.DOLLY_ROTATE,
          }}
        />
      </Canvas>

      <div className="flex flex-row flex-wrap justify-center gap-10 touch-pan-y">
        {technologies.map((technology) => (
          <View className="h-60 w-60 touch-pan-y" key={technology.name}>
            <Suspense fallback={null}>
              <Ball imgUrl={technology.icon} />
            </Suspense>
          </View>
        ))}
      </div>
    </div>
  );
};

export default BallCanvas;
