"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import Script from "next/script";

export default function LinkedIn() {
    return (
        <>
            <style jsx global>{`
                /* LinkedIn Widget Styling - Scoped to avoid conflicts */
                #linkedin-section .sk-ww-linkedin-profile-post .tutorial_link,
                #linkedin-section .sk-ww-linkedin-profile-post a[href*="sociablekit.com"] {
                    display: none !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post {
                    background-color: transparent !important;
                    border: none !important;
                    padding: 0 !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post > .sk-profile-header,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-ww-linkedin-profile-post-header {
                    display: none !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post .sk-button,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-header-follow-btn {
                    background-color: #10b981 !important;
                    color: white !important;
                    border: none !important;
                    border-radius: 8px !important;
                    padding: 12px 24px !important;
                    font-weight: 600 !important;
                    transition: all 0.2s ease !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post .sk-button:hover,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-header-follow-btn:hover {
                    background-color: #34d399 !important;
                    transform: scale(1.05) !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post .sk-linkedin-post,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-post,
                #linkedin-section .sk-ww-linkedin-profile-post article {
                    background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(5, 150, 105, 0.02)) !important;
                    backdrop-filter: blur(10px) !important;
                    -webkit-backdrop-filter: blur(10px) !important;
                    border: 1px solid rgba(16, 185, 129, 0.2) !important;
                    border-radius: 16px !important;
                    padding: 24px !important;
                    margin-bottom: 24px !important;
                    box-shadow: 0 8px 32px 0 rgba(16, 185, 129, 0.1) !important;
                    transition: all 0.3s ease !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post .sk-linkedin-post:hover,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-post:hover,
                #linkedin-section .sk-ww-linkedin-profile-post article:hover {
                    transform: scale(1.02) !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post h3 {
                    color: #10b981 !important;
                    font-weight: 600 !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post p {
                    color: #ffffff !important;
                    line-height: 1.6 !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post a {
                    color: #10b981 !important;
                    transition: color 0.2s ease !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post a:hover {
                    color: #34d399 !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post time,
                #linkedin-section .sk-ww-linkedin-profile-post small {
                    color: #64748b !important;
                }
            `}</style>

            <section id="linkedin-section" className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4 flex items-center gap-3">
                                <span className="text-emerald-500">05.</span>
                                Professional Network
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                                </span>
                            </h2>
                            <p className="text-slate-400 text-lg max-w-xl">
                                Connect with me on LinkedIn to see my latest updates, certifications, and tech insights.
                            </p>
                        </div>

                        <Link
                            href={DATA.contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center h-12 px-6 font-medium tracking-wide text-white transition-all duration-200 bg-emerald-500 rounded-lg hover:bg-emerald-400 hover:scale-105 focus:shadow-outline focus:outline-none gap-2 group"
                        >
                            <UserPlus className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                            Connect on LinkedIn
                        </Link>
                    </div>

                    <div className='sk-ww-linkedin-profile-post' data-embed-id='25625432'></div>
                    <Script src='https://widgets.sociablekit.com/linkedin-profile-posts/widget.js' strategy="lazyOnload" />
                </motion.div>
            </section>
        </>
    );
}
