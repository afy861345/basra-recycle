import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Decal, Float, OrbitControls, View, useTexture } from '@react-three/drei';

const Ball = (props) => {
  const [decal] = useTexture([props.imgUrl]);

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
  return (
    <div className="relative touch-pan-y">
      <Canvas
        frameloop="demand"
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: 'low-power' }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          touchAction: 'pan-y',
          zIndex: 0,
        }}
      >
        <View.Port />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate = {true} />
      </Canvas>

      <div className="relative z-10 flex flex-row flex-wrap justify-center gap-10 touch-pan-y">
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
