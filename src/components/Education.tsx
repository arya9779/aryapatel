"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
    return (
        <section id="education" className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
                    <span className="text-emerald-500">05.</span> Education
                </h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel p-8 rounded-2xl border border-zinc-800 hover:border-emerald-500/50 transition-all duration-300"
                >
                    <div className="flex items-start gap-6">
                        <div className="p-4 rounded-lg bg-emerald-500/10 text-emerald-500">
                            <GraduationCap className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                <h3 className="text-2xl font-bold text-slate-100">
                                    {DATA.education.degree}
                                </h3>
                                <span className="text-sm font-mono text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded mt-2 sm:mt-0 w-fit">
                                    {DATA.education.year}
                                </span>
                            </div>
                            <h4 className="text-lg text-slate-400 mb-3">
                                {DATA.education.institution}
                            </h4>
                            <p className="text-slate-300">
                                <span className="text-emerald-400 font-semibold">Focus:</span> {DATA.education.focus}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
