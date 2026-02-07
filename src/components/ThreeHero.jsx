import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Float, Environment, ContactShadows, useTexture } from '@react-three/drei';
import * as THREE from 'three';

function FloatingCard({ url, position, rotation, scale = 1 }) {
    const texture = useTexture(url);
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.y = rotation[1] + Math.sin(t * 0.5) * 0.1;
        meshRef.current.position.y = position[1] + Math.cos(t * 0.5) * 0.1;
    });

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} position={position} rotation={rotation} castShadow receiveShadow>
                <planeGeometry args={[3 * scale, 4 * scale]} />
                <meshStandardMaterial map={texture} side={THREE.DoubleSide} roughness={0.3} metalness={0.05} />
            </mesh>
        </Float>
    );
}

function FabricSheet({ position, color = "#EFECE5" }) {
    const meshRef = useRef();

    // Create a wavy plane
    const geometry = useMemo(() => {
        const geo = new THREE.PlaneGeometry(5, 5, 32, 32);
        return geo;
    }, []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const pos = geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const z = Math.sin(x * 0.5 + t) * Math.cos(y * 0.5 + t) * 0.2;
            pos.setZ(i, z);
        }
        pos.needsUpdate = true;
    });

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
            <mesh ref={meshRef} position={position} rotation={[-Math.PI / 3, 0, 0]} geometry={geometry} castShadow receiveShadow>
                <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.8} />
            </mesh>
        </Float>
    );
}

export default function ThreeHero() {
    return (
        <div className="w-full h-full min-h-[600px] relative">
            <Canvas shadows camera={{ position: [0, 0, 10], fov: 35 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />

                <FloatingCard url="/catalogue_page.png" position={[2, 1, 0]} rotation={[0, -0.2, 0]} scale={1.2} />
                <FloatingCard url="/fabric_tag.png" position={[-1, -2, 2]} rotation={[0.2, 0.4, -0.1]} scale={0.6} />

                <FabricSheet position={[-2, 2, -2]} color="#F9F8F6" />

                <ContactShadows position={[0, -4.5, 0]} opacity={0.4} scale={20} blur={2.5} far={4.5} />
                <Environment preset="studio" />
            </Canvas>
        </div>
    );
}
