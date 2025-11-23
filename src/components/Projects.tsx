"use client";
import { DATA } from "@/data";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { FolderGit2, Github, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
                    <span className="text-emerald-500">04.</span> Projects
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {DATA.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="h-full"
                        >
                            <Card className="h-full hover:bg-zinc-900/80 transition-all duration-300 group border-zinc-800 hover:border-emerald-500/50 flex flex-col">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-500 group-hover:text-emerald-400 transition-colors">
                                        <FolderGit2 className="w-6 h-6" />
                                    </div>
                                    <div className="flex gap-3">
                                        <Link href="#" className="text-zinc-400 hover:text-emerald-500 transition-colors">
                                            <Github className="w-5 h-5" />
                                        </Link>
                                        <Link href="#" className="text-zinc-400 hover:text-emerald-500 transition-colors">
                                            <ExternalLink className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 mb-2">
                                    <CardTitle className="text-xl group-hover:text-emerald-400 transition-colors">
                                        {project.title}
                                    </CardTitle>
                                    {project.status && (
                                        <span className="text-xs font-mono text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded border border-yellow-500/20 animate-pulse">
                                            {project.status}
                                        </span>
                                    )}
                                </div>
                                <CardDescription className="flex-grow">
                                    {project.description}
                                </CardDescription>

                                <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-wrap gap-2">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs font-mono text-emerald-400/80 bg-emerald-400/5 px-2 py-1 rounded border border-emerald-500/10"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
