
import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "./Loading";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={0.5} position-y={0} rotation-y={0} />
  );
};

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
