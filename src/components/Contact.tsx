"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import Link from "next/link";
import Script from "next/script";

export default function Contact() {
    return (
        <>
            <style jsx global>{`
                /* Hide tutorial links */
                #contact-linkedin .tutorial_link,
                #contact-linkedin a[href*="sociablekit.com"] {
                    display: none !important;
                }
                
                /* Main container - transparent */
                #contact-linkedin .sk-ww-linkedin-profile-post {
                    background-color: transparent !important;
                    border: none !important;
                }
                
                /* Override font to prevent CORB error */
                #contact-linkedin .sk-ww-linkedin-profile-post,
                #contact-linkedin .sk-ww-linkedin-profile-post * {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif !important;
                }
                
                /* Profile header */
                #contact-linkedin .sk-profile-header {
                    background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(5, 150, 105, 0.02)) !important;
                    border: 1px solid rgba(16, 185, 129, 0.2) !important;
                    border-radius: 16px !important;
                    padding: 24px !important;
                    margin-bottom: 24px !important;
                }
                
                /* Post items */
                #contact-linkedin .sk-post-item {
                    background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(5, 150, 105, 0.02)) !important;
                    backdrop-filter: blur(10px) !important;
                    border: 1px solid rgba(16, 185, 129, 0.2) !important;
                    border-radius: 16px !important;
                    padding: 24px !important;
                    margin-bottom: 24px !important;
                    box-shadow: 0 8px 32px 0 rgba(16, 185, 129, 0.1) !important;
                }
                
                /* Post header */
                #contact-linkedin .sk-post-header {
                    background: transparent !important;
                }
                
                /* Username */
                #contact-linkedin .sk-post-username {
                    color: #10b981 !important;
                    font-weight: 600 !important;
                    font-size: 1.125rem !important;
                }
                
                /* Date posted */
                #contact-linkedin .sk-post-dateposted {
                    color: #64748b !important;
                    font-size: 0.875rem !important;
                }
                
                /* Post body */
                #contact-linkedin .sk-post-body,
                #contact-linkedin .sk-post-body-short,
                #contact-linkedin .sk-post-body-full {
                    color: #ffffff !important;
                    line-height: 1.6 !important;
                }
                
                /* Read more/less links */
                #contact-linkedin .sk-post-readmore,
                #contact-linkedin .sk-post-readless {
                    color: #10b981 !important;
                    font-weight: 600 !important;
                }
                
                /* Post footer */
                #contact-linkedin .sk-post-footer {
                    border-top: 1px solid rgba(16, 185, 129, 0.2) !important;
                    padding-top: 16px !important;
                    margin-top: 16px !important;
                }
                
                /* Likes and comments */
                #contact-linkedin .sk-post-likes p,
                #contact-linkedin .sk-post-comments p {
                    color: #94a3b8 !important;
                }
                
                /* Icons */
                #contact-linkedin .sk-post-likes-icon svg path,
                #contact-linkedin .sk-post-comments-icon svg path {
                    fill: #94a3b8 !important;
                }
                
                /* Share button */
                #contact-linkedin .sk-post-share svg path {
                    fill: #94a3b8 !important;
                }
                
                #contact-linkedin .sk-post-share:hover svg path {
                    fill: #10b981 !important;
                }
                
                /* Profile image */
                #contact-linkedin .sk-post-userpic img {
                    border: 2px solid rgba(16, 185, 129, 0.3) !important;
                    border-radius: 50% !important;
                }
                
                /* Fallback for blocked profile images */
                #contact-linkedin .sk-post-userpic {
                    width: 48px !important;
                    height: 48px !important;
                    border-radius: 50% !important;
                    background: linear-gradient(135deg, #10b981, #059669) !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    color: white !important;
                    font-weight: bold !important;
                    font-size: 1.125rem !important;
                }
                
                #contact-linkedin .sk-post-userpic::before {
                    content: 'AP' !important;
                    position: absolute !important;
                    z-index: 0 !important;
                }
                
                #contact-linkedin .sk-post-userpic img {
                    position: relative !important;
                    z-index: 1 !important;
                }
                
                /* Post images */
                #contact-linkedin .sk-post-image-wrapper img {
                    border-radius: 12px !important;
                    margin-top: 16px !important;
                }
                
                /* LinkedIn link icon */
                #contact-linkedin .sk-post-link svg path {
                    fill: #10b981 !important;
                }
                
                /* Follow button */
                #contact-linkedin .sk-button,
                #contact-linkedin .sk-header-follow-btn {
                    background-color: #10b981 !important;
                    color: white !important;
                    border: none !important;
                    border-radius: 8px !important;
                    padding: 12px 24px !important;
                }
                
                #contact-linkedin .sk-button:hover {
                    background-color: #34d399 !important;
                }
                
                /* All links */
                #contact-linkedin a {
                    color: #10b981 !important;
                }
                
                #contact-linkedin a:hover {
                    color: #34d399 !important;
                }
            `}</style>

            <section id="contact" className="py-20 px-6 md:px-20 max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">
                        <span className="text-emerald-500">06.</span> Get In Touch
                    </h2>

                    <p className="text-slate-400 text-lg mb-10">
                        I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a
                            href={`mailto:${DATA.contact.email}`}
                            className="inline-flex items-center justify-center h-14 px-8 font-medium tracking-wide text-white transition duration-200 bg-emerald-600 rounded-lg hover:bg-emerald-700 focus:shadow-outline focus:outline-none"
                        >
                            <Mail className="w-5 h-5 mr-2" />
                            Say Hello
                        </a>

                        <Link
                            href={DATA.contact.github}
                            target="_blank"
                            className="inline-flex items-center justify-center h-14 px-8 font-medium tracking-wide text-slate-300 transition duration-200 border border-zinc-700 bg-zinc-900 rounded-lg hover:bg-zinc-800 hover:text-white focus:shadow-outline focus:outline-none"
                        >
                            <Github className="w-5 h-5 mr-2" />
                            GitHub
                        </Link>

                        <Link
                            href={DATA.contact.linkedin}
                            target="_blank"
                            className="inline-flex items-center justify-center h-14 px-8 font-medium tracking-wide text-slate-300 transition duration-200 border border-zinc-700 bg-zinc-900 rounded-lg hover:bg-zinc-800 hover:text-white focus:shadow-outline focus:outline-none"
                        >
                            <Linkedin className="w-5 h-5 mr-2" />
                            LinkedIn
                        </Link>
                    </div>
                </motion.div>

                {/* LinkedIn Feed */}
                <motion.div
                    id="contact-linkedin"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-20 max-w-4xl mx-auto"
                >
                    <h3 className="text-2xl font-bold text-slate-100 mb-8 flex items-center justify-center gap-3">
                        <Linkedin className="w-6 h-6 text-emerald-500" />
                        Latest from LinkedIn
                    </h3>

                    {/* Widget Container */}
                    <div className='sk-ww-linkedin-profile-post' data-embed-id='25625432'></div>

                    {/* Fallback message if widget is blocked */}
                    <noscript>
                        <div className="text-center p-8 border border-emerald-500/20 rounded-xl bg-emerald-500/5">
                            <p className="text-slate-400 mb-4">
                                LinkedIn feed is not available. Please disable your ad blocker or visit my profile directly.
                            </p>
                            <Link
                                href={DATA.contact.linkedin}
                                target="_blank"
                                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                            >
                                View LinkedIn Profile
                                <ExternalLink className="w-4 h-4" />
                            </Link>
                        </div>
                    </noscript>

                    <Script
                        src='https://widgets.sociablekit.com/linkedin-profile-posts/widget.js'
                        strategy="lazyOnload"
                        onError={() => {
                            console.log('LinkedIn widget blocked - showing fallback');
                        }}
                    />
                </motion.div>

                <footer className="mt-20 text-slate-600 text-sm">
                    <p>Designed &amp; Built by Arya Patel</p>
                </footer>
            </section>
        </>
    );
}
