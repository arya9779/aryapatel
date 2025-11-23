"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";
import {
    Cloud,
    Code2,
    Container,
    Shield,
    Award,
    Users
} from "lucide-react";
import { useState, useEffect } from "react";

const skillCategories = [
    {
        title: "Cloud & Infrastructure",
        icon: Cloud,
        skills: DATA.skills.cloud,
        color: "emerald",
        gradient: "from-emerald-500/20 to-emerald-500/5"
    },
    {
        title: "DevOps & CI/CD",
        icon: Container,
        skills: DATA.skills.devops,
        color: "blue",
        gradient: "from-blue-500/20 to-blue-500/5"
    },
    {
        title: "Programming",
        icon: Code2,
        skills: DATA.skills.programming,
        color: "purple",
        gradient: "from-purple-500/20 to-purple-500/5"
    },
    {
        title: "Cybersecurity",
        icon: Shield,
        skills: DATA.skills.cybersecurity,
        color: "red",
        gradient: "from-red-500/20 to-red-500/5"
    },
    {
        title: "Certifications",
        icon: Award,
        skills: DATA.skills.certifications,
        color: "yellow",
        gradient: "from-yellow-500/20 to-yellow-500/5"
    },
    {
        title: "Soft Skills",
        icon: Users,
        skills: DATA.skills.softSkills,
        color: "pink",
        gradient: "from-pink-500/20 to-pink-500/5"
    }
];

export default function Skills() {
    const [particles, setParticles] = useState<Array<{
        id: number;
        x: number;
        y: number;
        size: number;
        duration: number;
        delay: number;
    }>>([]);

    // Generate particles only on client side to avoid hydration mismatch
    useEffect(() => {
        setParticles(
            [...Array(30)].map(() => ({
                id: Math.random(),
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 4 + 2,
                duration: Math.random() * 3 + 3,
                delay: Math.random() * 2
            }))
        );
    }, []);

    return (
        <section id="skills" className="py-20 px-6 md:px-20 max-w-7xl mx-auto relative">
            {/* Framer Motion Particle Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className="absolute rounded-full bg-emerald-500/30"
                        style={{
                            left: `${particle.x}%`,
                            top: `${particle.y}%`,
                            width: particle.size,
                            height: particle.size,
                        }}
                        animate={{
                            x: [0, Math.random() * 100 - 50, 0],
                            y: [0, Math.random() * 100 - 50, 0],
                            scale: [1, Math.random() + 0.5, 1],
                            opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                            duration: particle.duration,
                            repeat: Infinity,
                            delay: particle.delay,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
                    <span className="text-emerald-500">03.</span> Tech Stack
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => {
                        const Icon = category.icon;
                        return (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <div className={`relative p-6 rounded-xl bg-gradient-to-br ${category.gradient} backdrop-blur-sm border border-${category.color}-500/10 hover:border-${category.color}-500/30 transition-all duration-300 h-full`}>
                                    {/* Icon Header */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`p-2 rounded-lg bg-${category.color}-500/10`}>
                                            <Icon className={`w-5 h-5 text-${category.color}-500`} />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-100">
                                            {category.title}
                                        </h3>
                                    </div>

                                    {/* Skills Tags */}
                                    <div className="flex flex-wrap gap-2">
                                        {category.skills.map((skill, skillIndex) => (
                                            <motion.span
                                                key={skill}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.3,
                                                    delay: index * 0.1 + skillIndex * 0.05
                                                }}
                                                whileHover={{ scale: 1.05, y: -2 }}
                                                className={`text-xs font-mono px-3 py-1.5 rounded-full bg-zinc-900/80 text-${category.color}-400 border border-${category.color}-500/20 hover:border-${category.color}-500/50 transition-all cursor-default`}
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
}
