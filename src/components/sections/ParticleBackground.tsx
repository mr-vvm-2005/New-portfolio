"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Scene({ count = 1200, reducedMotion }: { count?: number; reducedMotion: boolean }) {
    const points = useRef<THREE.Points>(null!);
    const icoRef = useRef<THREE.Mesh>(null!);
    const octRef = useRef<THREE.Mesh>(null!);
    const mouse = useRef({ x: 0, y: 0 });

    useEffect(() => {
        if (reducedMotion) return;
        const onMove = (e: MouseEvent) => {
            mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
            mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.6;
        };
        window.addEventListener("mousemove", onMove, { passive: true });
        return () => window.removeEventListener("mousemove", onMove);
    }, [reducedMotion]);

    const particles = useMemo(() => {
        const temp = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            temp[i * 3] = (Math.random() - 0.5) * 12;
            temp[i * 3 + 1] = (Math.random() - 0.5) * 12;
            temp[i * 3 + 2] = (Math.random() - 0.5) * 6;
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (reducedMotion) return;
        const time = state.clock.getElapsedTime();
        if (points.current) {
            points.current.rotation.y = time * 0.035 + mouse.current.x * 0.15;
            points.current.rotation.x = time * 0.015 + mouse.current.y * 0.15;
        }
        if (icoRef.current) {
            icoRef.current.rotation.x = time * 0.12;
            icoRef.current.rotation.y = time * 0.16;
            icoRef.current.position.y = 1.2 + Math.sin(time * 0.5) * 0.18;
        }
        if (octRef.current) {
            octRef.current.rotation.x = -time * 0.1;
            octRef.current.rotation.z = time * 0.14;
            octRef.current.position.y = -1.3 + Math.cos(time * 0.45) * 0.18;
        }
    });

    return (
        <>
            <points ref={points}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={count}
                        array={particles}
                        itemSize={3}
                        args={[particles, 3]}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.018}
                    color="#6C63FF"
                    transparent
                    opacity={0.45}
                    sizeAttenuation
                />
            </points>

            {/* Lightweight 3D wireframe geometric accents */}
            <mesh ref={icoRef} position={[3.2, 1.2, -1.8]}>
                <icosahedronGeometry args={[0.95, 0]} />
                <meshBasicMaterial color="#6C63FF" wireframe transparent opacity={0.12} />
            </mesh>

            <mesh ref={octRef} position={[-3.3, -1.3, -2.0]}>
                <octahedronGeometry args={[0.85, 0]} />
                <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.11} />
            </mesh>
        </>
    );
}

export default function ParticleBackground() {
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReducedMotion(mq.matches);
        const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, []);

    return (
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 75 }}>
                <color attach="background" args={["#0d0d1a"]} />
                <Scene reducedMotion={reducedMotion} />
            </Canvas>
        </div>
    );
}
