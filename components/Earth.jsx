import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { Decal, Float, OrbitControls, View, useTexture } from '@react-three/drei';

<<<<<<< HEAD
const Ball = (props) => {
    const [decal] = useTexture([props.imgUrl]);

    return (
        <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
            <ambientLight intensity={0.25} />
            <directionalLight position={[0, 0, 0.05]} />
            <mesh castShadow receiveShadow scale={2.75}>
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial
                    color='#fff8eb'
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
        <div className='relative'>

            <Canvas
                frameloop='demand'
                dpr={[1, 1.25]}
                gl={{ antialias: false, powerPreference: 'low-power' }}
                style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                }}
            >
                <View.Port />
                <OrbitControls enableZoom={false} />
            </Canvas>
=======
import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "./Loading";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");
>>>>>>> fb3490eef7cf87c7a559336f07e178e1ec9932e8

            <div className='flex flex-row flex-wrap justify-center gap-10'>
                {technologies.map((technology) => (
                    <View className='h-60 w-60' key={technology.name}>
                        <Suspense fallback={null}>
                            <Ball imgUrl={technology.icon} />
                        </Suspense>
                    </View>
                ))}
            </div>
        </div>
    );
};

<<<<<<< HEAD
export default BallCanvas;

=======
const EarthCanvas = () => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const updateTouch = () => {
      setIsTouch(
        window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window
      );
    };
    updateTouch();
    window.addEventListener("resize", updateTouch);
    return () => window.removeEventListener("resize", updateTouch);
  }, []);

  return (
    <Canvas
      shadows
      frameloop="always"
      dpr={[1, 1.25]}
      gl={{ antialias: false, powerPreference: "low-power" }}
      style={{
        touchAction: "pan-y",
        pointerEvents: isTouch ? "none" : "auto",
      }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          enableRotate={!isTouch}
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <Environment preset="city" />
        <Earth />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
>>>>>>> fb3490eef7cf87c7a559336f07e178e1ec9932e8
