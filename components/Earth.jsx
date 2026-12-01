import { Suspense } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "./Loading";

const Earth = () => {
  const earth = useGLTF("/planet/scene.gltf");
  return (
    <primitive object={earth.scene} scale={0.5} position-y={0} rotation-y={0} />
  );
};

const EarthCanvas = () => {
  return (
    <div style={{ width: "100%", height: "100%", touchAction: "pan-y" }}>
      <Canvas
        shadows
        frameloop="always"
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: "low-power" }}
        style={{ touchAction: "pan-y" }}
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
            enableZoom={false}
            enablePan={false}
            enableRotate
            touches={{ ONE: null, TWO: THREE.TOUCH.ROTATE }}
            enableDamping
            dampingFactor={0.05}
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
    </div>
  );
};

export default EarthCanvas;