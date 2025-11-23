"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-8">
                    <span className="text-emerald-500">01.</span> About Me
                </h2>
                <div className="glass-panel p-8 rounded-2xl">
                    <p className="text-slate-300 text-lg leading-relaxed">
                        {DATA.about.text}
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
