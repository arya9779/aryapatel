"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import DecryptedText from "./ui/DecryptedText";
import MagnetButton from "./ui/MagnetButton";

const Typewriter = ({ text, speed = 50 }: { text: string; speed?: number }) => {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        setDisplayedText("");
        let timer: NodeJS.Timeout;

        const startDelay = setTimeout(() => {
            let i = 0;
            timer = setInterval(() => {
                if (i < text.length) {
                    setDisplayedText(text.substring(0, i + 1));
                    i++;
                } else {
                    clearInterval(timer);
                }
            }, speed);
        }, 100);

        return () => {
            clearTimeout(startDelay);
            if (timer) clearInterval(timer);
        };
    }, [text, speed]);

    return (
        <span className="inline-block w-full break-words">
            {displayedText}
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-[2px] h-[1em] bg-emerald-500 ml-1 align-middle"
            />
        </span>
    );
};

export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col md:flex-row justify-center items-center px-6 md:px-20 max-w-7xl mx-auto pt-20 gap-12">
            <div className="flex-1">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-slate-100 mb-4">
                        <DecryptedText text={DATA.hero.headline} speed={30} maxIterations={10} />
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl md:text-3xl text-emerald-400 font-mono mb-6 min-h-[6rem] md:min-h-0 overflow-visible w-full max-w-4xl"
                >
                    <Typewriter text={DATA.hero.subhead} />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-slate-400 max-w-2xl text-lg mb-10"
                >
                    {DATA.hero.tagline}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-wrap gap-4"
                >
                    <Link href={DATA.hero.cta.primary.href}>
                        <MagnetButton className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-emerald-600 px-8 font-medium text-white transition-all duration-300 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-900">
                            <span className="mr-2">{DATA.hero.cta.primary.text}</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </MagnetButton>
                    </Link>

                    {DATA.hero.cta.secondary.map((btn) => (
                        <Link key={btn.text} href={btn.href} target="_blank">
                            <MagnetButton className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 px-6 font-medium text-slate-300 transition-all hover:bg-zinc-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 focus:ring-offset-zinc-900">
                                {btn.text === "GitHub" && <Github className="mr-2 w-4 h-4" />}
                                {btn.text === "LinkedIn" && <Linkedin className="mr-2 w-4 h-4" />}
                                {btn.text}
                            </MagnetButton>
                        </Link>
                    ))}
                </motion.div>
            </div>

            {/* Profile Photo */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative"
            >
                <div className="relative w-64 h-64 md:w-80 md:h-80">
                    {/* Animated border glow */}
                    <motion.div
                        animate={{
                            rotate: 360,
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 blur-xl opacity-50"
                    />

                    {/* Image container */}
                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-emerald-500/50 shadow-2xl shadow-emerald-500/20">
                        <img
                            src="/profile.jpg"
                            alt="Arya Patel"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

