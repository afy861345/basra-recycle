import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { Decal, Float, OrbitControls, View, useTexture } from '@react-three/drei';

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
    const [eventSource, setEventSource] = useState(null);

    return (
        <div ref={setEventSource} className='relative'>
            {eventSource && (
                <Canvas
                    eventSource={eventSource}
                    frameloop='always'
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
                    <OrbitControls domElement={eventSource} enableZoom={false} />
                </Canvas>
            )}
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

export default BallCanvas;
