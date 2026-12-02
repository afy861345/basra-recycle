import { Suspense, useEffect, useRef, useState } from "react";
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
  const [isTouch, setIsTouch] = useState(false);
  const [canRotateOnMobile, setCanRotateOnMobile] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredView(true);
      },
      { rootMargin: "1000px 0px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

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
  const rotateActive = !isTouch || canRotateOnMobile;

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", width: "100%", height: "100%" }}
    >
      {isTouch && (
        <button
          type="button"
          onClick={() => setCanRotateOnMobile((prev) => !prev)}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 10,
            padding: "6px 12px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.25)",
            background: canRotateOnMobile ? "#2563eb" : "rgba(15,23,42,0.75)",
            color: "#fff",
            fontSize: "12px",
          }}
        >
          {canRotateOnMobile ? "Done Rotating" : "Rotate 3D"}
        </button>
      )}

      {hasEnteredView && (
        <Canvas
          shadows
          frameloop={isInView ? "always" : "never"}
          dpr={[1, 1.25]}
          gl={{ antialias: false, powerPreference: "low-power" }}
          style={{
            pointerEvents: rotateActive ? "auto" : "none",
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
              enableZoom={false}
              enablePan={false}
              enableRotate={rotateActive}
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
      )}
    </div>
  );
};

export default EarthCanvas;