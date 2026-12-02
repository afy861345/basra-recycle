import { Canvas } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import { Decal, Float, OrbitControls, View, useTexture } from '@react-three/drei';

const Ball = ({ imgUrl }) => {
  const [decal] = useTexture([imgUrl]);

  return (
    <Float speed={1.2} rotationIntensity={0.75} floatIntensity={0.6}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[0, 0, 5]} intensity={1} />
      <mesh castShadow receiveShadow scale={2.35}>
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
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative touch-pan-y">
      <Canvas
        eventSource={containerRef}
        frameloop="always"
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: 'low-power' }}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          touchAction: 'pan-y',
          zIndex: 1,
        }}
      >
        <View.Port className="px-100"/>
      </Canvas>

      <div className="relative z-10 flex flex-row flex-wrap justify-center gap-10 touch-pan-y">
        {technologies.map((technology) => (
          <View
            key={technology.name}
            className="h-60 w-60 cursor-grab active:cursor-grabbing"
          >
            <Suspense fallback={null}>
              <Ball imgUrl={technology.icon} />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableRotate
              />
            </Suspense>
          </View>
        ))}
      </div>
    </div>
  );
};

export default BallCanvas;