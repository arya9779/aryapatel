"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: 'Home', link: '/' },
        { label: 'About', link: '#about' },
        { label: 'Work', link: '#experience' },
        { label: 'Skills', link: '#skills' },
        { label: 'Projects', link: '#projects' },
        { label: 'Contact', link: '#contact' }
    ];

    return (
        <>
            <style jsx>{`
                @keyframes liquid-shimmer {
                    0%, 100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }
                
                .liquid-glass-nav {
                    background: linear-gradient(
                        135deg,
                        rgba(16, 185, 129, 0.15) 0%,
                        rgba(5, 150, 105, 0.1) 25%,
                        rgba(16, 185, 129, 0.12) 50%,
                        rgba(6, 182, 212, 0.08) 75%,
                        rgba(16, 185, 129, 0.15) 100%
                    );
                    background-size: 200% 200%;
                    animation: liquid-shimmer 8s ease infinite;
                }
                
                .nav-item {
                    position: relative;
                    overflow: hidden;
                }
                
                .nav-item::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(
                        90deg,
                        transparent,
                        rgba(16, 185, 129, 0.3),
                        transparent
                    );
                    transition: left 0.5s ease;
                }
                
                .nav-item:hover::before {
                    left: 100%;
                }
                
                .nav-item-bg {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        135deg,
                        rgba(16, 185, 129, 0.2),
                        rgba(5, 150, 105, 0.15)
                    );
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    border-radius: 12px;
                }
                
                .nav-item:hover .nav-item-bg {
                    opacity: 1;
                }
            `}</style>

            <nav
                className={`fixed bottom-0 left-1/2 -translate-x-1/2 z-50 mb-6 transition-all duration-500 ${scrolled ? 'opacity-100 scale-100' : 'opacity-90 scale-95'
                    }`}
                style={{
                    pointerEvents: 'auto'
                }}
            >
                <div
                    className="liquid-glass-nav flex items-center gap-2 px-8 py-4 rounded-full relative"
                    style={{
                        backdropFilter: 'blur(20px) saturate(180%)',
                        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                        border: '1.5px solid rgba(16, 185, 129, 0.3)',
                        boxShadow: `
                            0 8px 32px 0 rgba(16, 185, 129, 0.2),
                            inset 0 1px 0 0 rgba(255, 255, 255, 0.1),
                            inset 0 -1px 0 0 rgba(16, 185, 129, 0.1),
                            0 0 60px rgba(16, 185, 129, 0.15)
                        `,
                    }}
                >
                    {/* Liquid glow effect */}
                    <div
                        className="absolute inset-0 rounded-full opacity-50"
                        style={{
                            background: 'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.3), transparent 70%)',
                            filter: 'blur(10px)',
                            pointerEvents: 'none'
                        }}
                    />

                    {navLinks.map((link, index) => (
                        <Link
                            key={link.label}
                            href={link.link}
                            className="nav-item relative px-5 py-2.5 text-sm font-semibold transition-all duration-300 rounded-xl z-10"
                            style={{
                                color: hoveredIndex === index ? '#10b981' : '#e2e8f0',
                                transform: hoveredIndex === index ? 'translateY(-2px) scale(1.05)' : 'translateY(0) scale(1)',
                                textShadow: hoveredIndex === index ? '0 0 20px rgba(16, 185, 129, 0.5)' : 'none',
                            }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <div className="nav-item-bg" />
                            <span className="relative z-10">{link.label}</span>
                        </Link>
                    ))}

                    {/* Bottom reflection */}
                    <div
                        className="absolute bottom-0 left-0 right-0 h-1/2 rounded-b-full opacity-30"
                        style={{
                            background: 'linear-gradient(to bottom, transparent, rgba(16, 185, 129, 0.1))',
                            pointerEvents: 'none'
                        }}
                    />
                </div>
            </nav>
        </>
    );
}
