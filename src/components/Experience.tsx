"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";

export default function Experience() {
    return (
        <section id="experience" className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
                    <span className="text-emerald-500">02.</span> Experience
                </h2>

                <div className="relative border-l border-zinc-800 ml-3 md:ml-6 space-y-12">
                    {DATA.experience.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-zinc-900" />

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                <h3 className="text-xl font-bold text-slate-100">
                                    {job.role}
                                </h3>
                                <span className="text-sm font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded mt-1 sm:mt-0 w-fit">
                                    {job.year}
                                </span>
                            </div>

                            <h4 className="text-lg text-slate-400 mb-1">{job.company}</h4>
                            <p className="text-sm text-slate-500 mb-4">{job.location}</p>

                            <p className="text-slate-300 bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/50">
                                {job.highlight}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
