import { Suspense, useRef, useState } from "react";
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
  const touchStart = useRef({ x: 0, y: 0 });
  const [allowRotate, setAllowRotate] = useState(true);

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      setAllowRotate(true);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 1) {
      const dx = Math.abs(e.touches[0].clientX - touchStart.current.x);
      const dy = Math.abs(e.touches[0].clientY - touchStart.current.y);

      // If moving mostly up/down, let the page scroll instead of locking onto rotation
      if (dy > dx && dy > 10) {
        setAllowRotate(false);
      } else if (dx > dy && dx > 10) {
        setAllowRotate(true);
      }
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      style={{
        width: "100%",
        height: "100%",
        touchAction: "pan-y",
        pointerEvents: allowRotate ? "auto" : "none",
      }}
    >
      <Canvas
        shadows
        frameloop="always"
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: "low-power" }}
        camera={{
          fov: 45,
          near: 0.1,
          far: 200,
          position: [-4, 3, 6],
        }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enabled={allowRotate}
            autoRotate
            enableZoom={false}
            enablePan={false}
            enableRotate={allowRotate}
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