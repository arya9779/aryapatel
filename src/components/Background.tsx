"use client";
import { useState, useEffect } from "react";

export default function Background() {
    const [stars, setStars] = useState<Array<{
        top: number;
        left: number;
        width: number;
        height: number;
        animationDuration: number;
        animationDelay: number;
    }>>([]);

    const [floatingOrbs, setFloatingOrbs] = useState<Array<{
        top: number;
        left: number;
        size: number;
        duration: number;
        delay: number;
    }>>([]);

    // Generate stars and orbs only on client side
    useEffect(() => {
        setStars(
            [...Array(50)].map(() => ({
                top: Math.random() * 100,
                left: Math.random() * 100,
                width: Math.random() * 2 + 0.5,
                height: Math.random() * 2 + 0.5,
                animationDuration: Math.random() * 3 + 2,
                animationDelay: Math.random() * 2
            }))
        );

        setFloatingOrbs(
            [...Array(8)].map(() => ({
                top: Math.random() * 100,
                left: Math.random() * 100,
                size: Math.random() * 200 + 100,
                duration: Math.random() * 20 + 15,
                delay: Math.random() * 5
            }))
        );
    }, []);

    return (
        <>
            <style jsx>{`
                @keyframes float {
                    0%, 100% {
                        transform: translate(0, 0) scale(1);
                    }
                    33% {
                        transform: translate(30px, -30px) scale(1.1);
                    }
                    66% {
                        transform: translate(-20px, 20px) scale(0.9);
                    }
                }

                @keyframes pulse-glow {
                    0%, 100% {
                        opacity: 0.3;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.6;
                        transform: scale(1.05);
                    }
                }

                .floating-orb {
                    animation: float var(--duration) ease-in-out infinite;
                    animation-delay: var(--delay);
                }
            `}</style>

            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Base dark background */}
                <div className="absolute inset-0 bg-zinc-950" />

                {/* Tiny Grid Pattern - Much smaller squares */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `
                            linear-gradient(#10b981 0.5px, transparent 0.5px),
                            linear-gradient(to right, #10b981 0.5px, transparent 0.5px)
                        `,
                        backgroundSize: '20px 20px'
                    }}
                />

                {/* Secondary micro grid for depth */}
                <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `
                            linear-gradient(#06b6d4 0.5px, transparent 0.5px),
                            linear-gradient(to right, #06b6d4 0.5px, transparent 0.5px)
                        `,
                        backgroundSize: '10px 10px'
                    }}
                />

                {/* Floating gradient orbs */}
                <div className="absolute inset-0">
                    {floatingOrbs.map((orb, i) => (
                        <div
                            key={`orb-${i}`}
                            className="floating-orb absolute rounded-full blur-3xl"
                            style={{
                                top: `${orb.top}%`,
                                left: `${orb.left}%`,
                                width: `${orb.size}px`,
                                height: `${orb.size}px`,
                                background: i % 3 === 0
                                    ? 'radial-gradient(circle, rgba(16, 185, 129, 0.15), transparent)'
                                    : i % 3 === 1
                                        ? 'radial-gradient(circle, rgba(6, 182, 212, 0.1), transparent)'
                                        : 'radial-gradient(circle, rgba(5, 150, 105, 0.12), transparent)',
                                '--duration': `${orb.duration}s`,
                                '--delay': `${orb.delay}s`,
                            } as React.CSSProperties}
                        />
                    ))}
                </div>

                {/* Main radial gradient - larger and more prominent */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_1000px_at_50%_300px,#10b98120,transparent)]" />

                {/* Secondary radial gradient from bottom */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_100%,#05966915,transparent)]" />

                {/* Enhanced stars/particles */}
                <div className="absolute inset-0">
                    {stars.map((star, i) => (
                        <div
                            key={`star-${i}`}
                            className="absolute rounded-full animate-pulse"
                            style={{
                                top: `${star.top}%`,
                                left: `${star.left}%`,
                                width: `${star.width}px`,
                                height: `${star.height}px`,
                                background: i % 4 === 0
                                    ? 'rgba(16, 185, 129, 0.4)'
                                    : i % 4 === 1
                                        ? 'rgba(6, 182, 212, 0.3)'
                                        : i % 4 === 2
                                            ? 'rgba(5, 150, 105, 0.35)'
                                            : 'rgba(255, 255, 255, 0.2)',
                                boxShadow: i % 3 === 0 ? `0 0 ${star.width * 2}px rgba(16, 185, 129, 0.5)` : 'none',
                                animationDuration: `${star.animationDuration}s`,
                                animationDelay: `${star.animationDelay}s`
                            }}
                        />
                    ))}
                </div>

                {/* Vignette effect */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.4) 100%)'
                    }}
                />

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/5 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 blur-3xl rounded-full translate-x-1/2 translate-y-1/2" />

                {/* Noise texture overlay */}
                <div
                    className="absolute inset-0 opacity-[0.015]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                />
            </div>
        </>
    );
}
