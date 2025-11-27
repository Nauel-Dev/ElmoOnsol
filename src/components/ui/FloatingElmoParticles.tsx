"use client";

import { useEffect, useState } from "react";

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    rotation: number;
}

export function FloatingElmoParticles() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        // Create initial particles
        const initialParticles: Particle[] = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 30 + 20,
            speed: Math.random() * 2 + 1,
            rotation: Math.random() * 360,
        }));
        setParticles(initialParticles);

        // Animate particles
        const interval = setInterval(() => {
            setParticles(prev =>
                prev.map(p => ({
                    ...p,
                    y: p.y > 100 ? -10 : p.y + p.speed * 0.1,
                    x: p.x + Math.sin(p.y / 10) * 0.5,
                    rotation: p.rotation + 1,
                }))
            );
        }, 50);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map(particle => (
                <div
                    key={particle.id}
                    className="absolute"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        fontSize: `${particle.size}px`,
                        transform: `rotate(${particle.rotation}deg)`,
                        transition: 'all 0.05s linear',
                        opacity: 0.6,
                    }}
                >
                    🔴
                </div>
            ))}
        </div>
    );
}
