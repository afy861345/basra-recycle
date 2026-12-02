import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useRef, useEffect, useState } from 'react';
import { Decal, Float, OrbitControls, View, useTexture } from '@react-three/drei';
const Ball = ({ imgUrl, index }) => {
  const [decal] = useTexture([imgUrl]);
  const ballRef = useRef(null);
  const dragRef = useRef({ dragging: false, lastX: 0, lastY: 0 });

  const floatSpeed = 1 + (index % 4) * 0.2;
  const rotIntensity = 0.5 + (index % 3) * 0.2;
  useFrame((_, delta) => {
    if (!ballRef.current || dragRef.current.dragging) return;
    const dir = index % 2 === 0 ? 1 : -1;
    ballRef.current.rotation.y += delta * 0.35 * dir;
  });
  const handlePointerDown = (e) => {
    e.stopPropagation();
    dragRef.current = {
      dragging: true,
      lastX: e.clientX,
      lastY: e.clientY,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging || !ballRef.current) return;
    e.stopPropagation();

    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    ballRef.current.rotation.y += dx * 0.015;
    ballRef.current.rotation.x += dy * 0.015;
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.dragging) return;
    e.stopPropagation();
    dragRef.current.dragging = false;
  };
  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={rotIntensity}
      floatIntensity={0.45}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[0, 0, 5]} intensity={1} />
      <group
        ref={ballRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <mesh castShadow receiveShadow scale={2}>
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
      </group>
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
        {technologies.map((technology, index) => (
          <div
            key={technology.name}
            className="flex h-40 w-40 md:h-60 md:w-60 items-center justify-center touch-pan-y"
          >
            {hasEnteredView && (
              <View className="h-40 w-40 cursor-grab active:cursor-grabbing touch-pan-y">
                <Suspense fallback={null}>
                  <Ball imgUrl={technology.icon} index={index} />
                </Suspense>
              </View>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BallCanvas;