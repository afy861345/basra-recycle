import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Center, Environment, OrbitControls, Sparkles } from "@react-three/drei";
import CanvasLoader from "./Loading";

function True3DLogo() {
    const { scene } = useGLTF("/logo.glb");
    const logoRef = useRef();

    useFrame((_, delta) => {
        if (logoRef.current) {
            logoRef.current.rotation.y += delta * 0.6
        }
    })

    return (

        <group ref={logoRef}>
            <Center>
                {/* Adjust the 3rd number (Z) slightly until it faces straight forward */}
                <primitive object={scene} scale={17} rotation={[Math.PI / 6, -Math.PI / 4, 0]} />

            </Center>
            <Sparkles
                count={70}
                scale={1}
                color="#fff4cc"
                size={1}
                speed={0.15}
                opacity={0.55}
                noise={0.2}
            />


        </group>
    );
}

useGLTF.preload("/logo.glb");

export default function HeaderLogo3D() {
    return (
        <div className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 cursor-pointer">
            <Canvas
                camera={{ position: [0, 0, 4.5], fov: 45 }}
                dpr={[1, 1.25]}
                gl={{ antialias: false, powerPreference: "low-power" }}
            >
                <OrbitControls enableRotate />
                <ambientLight intensity={0.7} />
                <directionalLight position={[5, 5, 5]} intensity={1.5} />
                <Environment preset="city" />
                <Suspense fallback={<CanvasLoader />}>
                    <True3DLogo />
                </Suspense>
            </Canvas>
        </div>
    );
}
