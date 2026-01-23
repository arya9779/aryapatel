"use client";
import { DATA } from "@/data";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";

export default function LinkedIn() {
    useEffect(() => {
        const limitPosts = () => {
            const widget = document.querySelector('#linkedin-section .sk-ww-linkedin-profile-post');
            if (!widget) {
                console.log('Widget not found yet...');
                return;
            }

            console.log('Widget found! Analyzing structure...');
            console.log('Widget HTML:', widget.innerHTML.substring(0, 500));

            // Try multiple strategies to find posts
            let posts: Element[] = [];

            // Strategy 1: Look for common post class patterns
            const selectors = [
                '.sk-linkedin-post',
                '.sk-post',
                'article',
                '[class*="post-item"]',
                '[class*="feed-item"]',
                '[data-post]',
                'li',
                'div[class*="item"]'
            ];

            for (const selector of selectors) {
                const found = Array.from(widget.querySelectorAll(selector));
                if (found.length > 0) {
                    console.log(`Found ${found.length} elements with selector: ${selector}`);
                    posts = found;
                    break;
                }
            }

            // Strategy 2: If no posts found, get direct children
            if (posts.length === 0) {
                posts = Array.from(widget.children).filter(child => {
                    const tag = child.tagName.toLowerCase();
                    return tag !== 'style' && tag !== 'script';
                });
                console.log(`Using direct children strategy: ${posts.length} elements`);
            }

            // Log all class names for debugging
            posts.forEach((post, i) => {
                console.log(`Post ${i} classes:`, post.className);
            });

            console.log(`Total posts found: ${posts.length}, will hide after 6`);

            // AGGRESSIVELY hide posts after the 6th one
            posts.forEach((post, index) => {
                if (index >= 6) {
                    const el = post as HTMLElement;
                    el.remove(); // Just remove it from DOM completely!
                    console.log(`Removed post ${index}`);
                }
            });

            // AGGRESSIVELY truncate ALL text in the widget
            const textWalker = document.createTreeWalker(
                widget,
                NodeFilter.SHOW_TEXT,
                null
            );

            const textNodes: Node[] = [];
            let currentNode = textWalker.nextNode();
            while (currentNode) {
                textNodes.push(currentNode);
                currentNode = textWalker.nextNode();
            }

            textNodes.forEach(node => {
                const text = node.textContent || '';
                // Skip very short text (likely dates/labels)
                if (text.trim().length > 200) {
                    node.textContent = text.substring(0, 200) + '...';
                    console.log('Truncated long text');
                }
            });

            // Hide any "Load More" buttons
            const buttons = widget.querySelectorAll('button, a');
            buttons.forEach(button => {
                const text = button.textContent?.toLowerCase() || '';
                if (text.includes('load') || text.includes('more') || text.includes('show')) {
                    (button as HTMLElement).remove();
                    console.log('Removed button:', text);
                }
            });

            console.log('Limiting complete!');
        };

        // Run after widget loads with multiple attempts
        const timeouts = [1000, 2000, 3000, 4000, 5000, 6000, 7000];
        const intervals: NodeJS.Timeout[] = [];

        timeouts.forEach(delay => {
            intervals.push(setTimeout(() => {
                console.log(`Running limitPosts at ${delay}ms`);
                limitPosts();
            }, delay));
        });

        // Also observe DOM changes
        const observer = new MutationObserver((mutations) => {
            const hasNewContent = mutations.some(mutation =>
                mutation.addedNodes.length > 0
            );
            if (hasNewContent) {
                console.log('New content detected, running limitPosts');
                limitPosts();
            }
        });

        const targetNode = document.getElementById('linkedin-section');
        if (targetNode) {
            observer.observe(targetNode, {
                childList: true,
                subtree: true,
                attributes: false
            });
        }

        return () => {
            observer.disconnect();
            intervals.forEach(clearTimeout);
        };
    }, []);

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
                    background-color: #0ea5e9 !important;
                    color: white !important;
                    border: none !important;
                    border-radius: 8px !important;
                    padding: 12px 24px !important;
                    font-weight: 600 !important;
                    transition: all 0.2s ease !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post .sk-button:hover,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-header-follow-btn:hover {
                    background-color: #38bdf8 !important;
                    transform: scale(1.05) !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post .sk-linkedin-post,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-post,
                #linkedin-section .sk-ww-linkedin-profile-post article {
                    background: linear-gradient(135deg, rgba(14, 165, 233, 0.05), rgba(3, 105, 161, 0.02)) !important;
                    backdrop-filter: blur(10px) !important;
                    -webkit-backdrop-filter: blur(10px) !important;
                    border: 1px solid rgba(14, 165, 233, 0.2) !important;
                    border-radius: 16px !important;
                    padding: 24px !important;
                    margin-bottom: 24px !important;
                    box-shadow: 0 8px 32px 0 rgba(14, 165, 233, 0.1) !important;
                    transition: all 0.3s ease !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post .sk-linkedin-post:hover,
                #linkedin-section .sk-ww-linkedin-profile-post .sk-post:hover,
                #linkedin-section .sk-ww-linkedin-profile-post article:hover {
                    transform: scale(1.02) !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post h3 {
                    color: #0ea5e9 !important;
                    font-weight: 600 !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post p {
                    color: #ffffff !important;
                    line-height: 1.6 !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post a {
                    color: #0ea5e9 !important;
                    transition: color 0.2s ease !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post a:hover {
                    color: #38bdf8 !important;
                }
                
                #linkedin-section .sk-ww-linkedin-profile-post time,
                #linkedin-section .sk-ww-linkedin-profile-post small {
                    color: #64748b !important;
                }

                /* Hide load more buttons */
                #linkedin-section .sk-ww-linkedin-profile-post button[class*="load"],
                #linkedin-section .sk-ww-linkedin-profile-post button[class*="more"],
                #linkedin-section .sk-ww-linkedin-profile-post a[class*="load"],
                #linkedin-section .sk-ww-linkedin-profile-post a[class*="more"],
                #linkedin-section .sk-ww-linkedin-profile-post .sk-load-more {
                    display: none !important;
                    visibility: hidden !important;
                }

                /* Limit container height to show approximately 6 posts */
                #linkedin-section .sk-ww-linkedin-profile-post {
                    max-height: 2400px !important;
                    overflow: hidden !important;
                    position: relative !important;
                }

                /* Add fade at bottom to hide cut-off posts */
                #linkedin-section .sk-ww-linkedin-profile-post::after {
                    content: '' !important;
                    position: absolute !important;
                    bottom: 0 !important;
                    left: 0 !important;
                    right: 0 !important;
                    height: 100px !important;
                    background: linear-gradient(to bottom, transparent, #09090b) !important;
                    pointer-events: none !important;
                }

                /* Truncate ALL text content aggressively */
                #linkedin-section .sk-ww-linkedin-profile-post * {
                    max-height: 200px !important;
                }

                #linkedin-section .sk-ww-linkedin-profile-post p,
                #linkedin-section .sk-ww-linkedin-profile-post div,
                #linkedin-section .sk-ww-linkedin-profile-post span {
                    display: -webkit-box !important;
                    -webkit-line-clamp: 3 !important;
                    -webkit-box-orient: vertical !important;
                    overflow: hidden !important;
                    text-overflow: ellipsis !important;
                    max-height: 4.5em !important;
                    line-height: 1.5em !important;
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
                                <span className="text-sky-500">05.</span>
                                Professional Network
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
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
                            className="inline-flex items-center justify-center h-12 px-6 font-medium tracking-wide text-white transition-all duration-200 bg-sky-500 rounded-lg hover:bg-sky-400 hover:scale-105 focus:shadow-outline focus:outline-none gap-2 group"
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
