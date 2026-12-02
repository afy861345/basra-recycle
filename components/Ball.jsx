import { Canvas } from '@react-three/fiber';
import { Suspense, useRef, useEffect, useState } from 'react';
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
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredView(true);
      },
      { rootMargin: '150px 0px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={containerRef} className="relative touch-pan-y">
      {hasEnteredView && (
        <Canvas
          eventSource={containerRef}
          frameloop={isInView ? 'always' : 'never'}
          dpr={[1, 1.25]}
          gl={{ antialias: false, powerPreference: 'low-power' }}
          style={{
            position: 'fixed',
            inset: 0,
            width: '100dvw',
            height: '100dvh',
            pointerEvents: 'none',
            touchAction: 'pan-y',
            zIndex: 1,

          }}
        >
          <View.Port />
        </Canvas>
      )}
      <div className="relative z-10 flex flex-row flex-wrap justify-center gap-8 touch-pan-y">
        {technologies.map((technology) => (
          <div
            key={technology.name}
            className="flex h-60 w-60 items-center justify-center touch-pan-y"
          >
            <View className="h-40 w-40 cursor-grab active:cursor-grabbing touch-pan-y">
              <Suspense fallback={null}>
                <Ball imgUrl={technology.icon} />
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  enableRotate
                />
              </Suspense>
            </View>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BallCanvas;