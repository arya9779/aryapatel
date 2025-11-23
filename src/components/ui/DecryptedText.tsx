"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

export default function DecryptedText({
    text,
    speed = 50,
    maxIterations = 10,
    className,
    animateOn = "view",
}: {
    text: string;
    speed?: number;
    maxIterations?: number;
    className?: string;
    animateOn?: "view" | "hover";
}) {
    const [displayText, setDisplayText] = useState(text);
    const [isScrambling, setIsScrambling] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);
    const containerRef = useRef<HTMLSpanElement>(null);

    const scramble = useCallback(() => {
        if (isScrambling) return;
        setIsScrambling(true);

        const originalText = text.split("");
        let iterations = 0;

        const interval = setInterval(() => {
            setDisplayText(() => {
                return originalText
                    .map((char, index) => {
                        if (char === " ") return " ";
                        if (iterations > maxIterations + index) return char;
                        return characters[Math.floor(Math.random() * characters.length)];
                    })
                    .join("");
            });

            if (iterations > maxIterations + originalText.length) {
                clearInterval(interval);
                setIsScrambling(false);
                setDisplayText(text);
            }
            iterations++;
        }, speed);
    }, [isScrambling, text, maxIterations, speed]);

    useEffect(() => {
        if (animateOn === "view" && !hasAnimated) {
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting) {
                        scramble();
                        setHasAnimated(true);
                    }
                },
                { threshold: 0.1 }
            );

            if (containerRef.current) {
                observer.observe(containerRef.current);
            }

            return () => observer.disconnect();
        }
    }, [animateOn, hasAnimated, scramble]);

    return (
        <motion.span
            ref={containerRef}
            className={className}
            onMouseEnter={animateOn === "hover" ? scramble : undefined}
        >
            {displayText}
        </motion.span>
    );
}
