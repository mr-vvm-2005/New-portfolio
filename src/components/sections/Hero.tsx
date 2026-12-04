"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import gsap from "gsap";

import { Github, Linkedin, Instagram, Twitter, Printer, Code2, Layers, Terminal } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const prefersReducedMotion = useReducedMotion();

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
    const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

    const bgTranslateX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
    const bgTranslateY = useTransform(smoothY, [-0.5, 0.5], [-28, 28]);
    const card1X = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
    const card1Y = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
    const card2X = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
    const card2Y = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        if (prefersReducedMotion || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    useEffect(() => {
        if (!textRef.current) return;

        const el = textRef.current;
        const text = el.innerText;

        if (prefersReducedMotion) {
            el.style.opacity = "1";
        } else {
            el.innerHTML = text
                .split(" ")
                .map((word) => `<span class="inline-block opacity-0 translate-y-full">${word}&nbsp;</span>`)
                .join("");

            gsap.to(el.querySelectorAll("span"), {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power4.out",
                delay: 0.4,
            });
        }

        let longPressTimer: NodeJS.Timeout;

        const handleStart = () => {
            longPressTimer = setTimeout(() => {
                window.open("https://www.linkedin.com/in/mrvvmoffical2005", "_blank");
                if (typeof navigator !== "undefined" && navigator.vibrate) {
                    navigator.vibrate(50);
                }
            }, 800);
        };

        const handleEnd = () => {
            if (longPressTimer) clearTimeout(longPressTimer);
        };

        el.addEventListener("touchstart", handleStart, { passive: true });
        el.addEventListener("touchend", handleEnd);
        el.addEventListener("mousedown", handleStart);
        el.addEventListener("mouseup", handleEnd);
        el.addEventListener("mouseleave", handleEnd);

        return () => {
            el.removeEventListener("touchstart", handleStart);
            el.removeEventListener("touchend", handleEnd);
            el.removeEventListener("mousedown", handleStart);
            el.removeEventListener("mouseup", handleEnd);
            el.removeEventListener("mouseleave", handleEnd);
        };
    }, [prefersReducedMotion]);

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative min-h-screen h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6"
        >
            {/* Ambient mouse-responsive gradient lighting */}
            <motion.div
                style={prefersReducedMotion ? undefined : { x: bgTranslateX, y: bgTranslateY }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"
            >
                <div className="w-[340px] sm:w-[540px] h-[340px] sm:h-[540px] rounded-full bg-gradient-to-tr from-[#6C63FF]/18 via-[#8b5cf6]/10 to-[#00D4FF]/15 blur-[110px]" />
            </motion.div>

            {/* Subtle 3D floating coding glass cards (desktop/tablet) */}
            <motion.div
                style={prefersReducedMotion ? undefined : { x: card1X, y: card1Y }}
                aria-hidden="true"
                className="hidden lg:flex items-center gap-2.5 glass px-4 py-2.5 rounded-2xl border border-white/10 shadow-xl shadow-black/30 absolute top-[24%] left-[8%] text-xs font-mono text-white/60 pointer-events-none animate-float-slow"
            >
                <Code2 size={15} className="text-[#00D4FF]" />
                <span>React · Next.js · Node.js</span>
            </motion.div>

            <motion.div
                style={prefersReducedMotion ? undefined : { x: card2X, y: card2Y }}
                aria-hidden="true"
                className="hidden lg:flex items-center gap-2.5 glass px-4 py-2.5 rounded-2xl border border-white/10 shadow-xl shadow-black/30 absolute bottom-[26%] right-[8%] text-xs font-mono text-white/60 pointer-events-none animate-float-slow"
            >
                <Terminal size={15} className="text-[#6C63FF]" />
                <span>{"{ fullStack: true }"}</span>
            </motion.div>

            <motion.div
                style={prefersReducedMotion ? undefined : { x: card1X, y: card2Y }}
                aria-hidden="true"
                className="hidden xl:flex items-center gap-2 glass px-3.5 py-2 rounded-xl border border-white/10 shadow-lg absolute top-[28%] right-[12%] text-[11px] font-mono text-white/50 pointer-events-none"
            >
                <Layers size={14} className="text-accent-violet" />
                <span>UI/UX · REST APIs</span>
            </motion.div>

            <div className="z-10 text-center max-w-5xl mx-auto">
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 shadow-lg shadow-[#6C63FF]/10"
                >
                    <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
                    <span className="text-xs sm:text-sm font-mono text-accent-blue uppercase tracking-widest">
                        Available for new projects
                    </span>
                </motion.div>

                <h1
                    ref={textRef}
                    className="text-[26px] min-[375px]:text-[32px] sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-[1.1] select-none cursor-pointer transition-all duration-300 active:scale-95 active:text-accent-blue hover:scale-[1.02] md:hover:scale-[1.03] hover:text-accent-blue hover:drop-shadow-[0_0_20px_rgba(108,99,255,0.35)] whitespace-nowrap"
                >
                    Vetrivel Murugan P
                </h1>

                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.0 }}
                    className="text-base sm:text-lg md:text-2xl text-white/65 mb-10 sm:mb-12 max-w-2xl mx-auto min-h-[3.5rem] flex items-center justify-center"
                >
                    <Typewriter texts={["Full Stack Web Developer", "Frontend Developer", "Freelance Developer", "UI/UX Designer"]} />
                </motion.div>

                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
                >
                    <Link
                        href="/resume"
                        className="group relative px-8 py-3.5 rounded-full bg-white text-[#000] font-bold overflow-hidden transition-all hover:pr-14 hover:bg-accent-blue hover:text-white border border-white active:scale-95 shadow-lg shadow-[#6C63FF]/15"
                    >
                        <span className="relative z-10 flex items-center gap-2 text-sm uppercase tracking-widest">
                            <Printer size={18} />
                            Resume
                        </span>
                        <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
                            &rarr;
                        </span>
                    </Link>

                    <div className="flex items-center gap-4 sm:gap-5">
                        <SocialIcon href="https://github.com/mr-vvm-2005" label="GitHub" icon={<Github size={20} />} />
                        <SocialIcon href="https://www.linkedin.com/in/mrvvmoffical2005" label="LinkedIn" icon={<Linkedin size={20} />} />
                        <SocialIcon href="https://x.com/vetrivelvvm" label="X (Twitter)" icon={<Twitter size={20} />} />
                        <SocialIcon href="https://www.instagram.com/mr.vvm_official/" label="Instagram" icon={<Instagram size={20} />} />
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <div className="w-px h-10 sm:h-12 bg-gradient-to-b from-accent-blue to-transparent" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">Scroll</span>
            </motion.div>
        </section>
    );
}

function Typewriter({ texts }: { texts: string[] }) {
    const [index, setIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [speed, setSpeed] = useState(150);

    useEffect(() => {
        const handleTyping = () => {
            const currentText = texts[index];
            if (isDeleting) {
                setDisplayText(currentText.substring(0, displayText.length - 1));
                setSpeed(50);
            } else {
                setDisplayText(currentText.substring(0, displayText.length + 1));
                setSpeed(150);
            }

            if (!isDeleting && displayText === currentText) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && displayText === "") {
                setIsDeleting(false);
                setIndex((prev: number) => (prev + 1) % texts.length);
            }
        };

        const timer = setTimeout(handleTyping, speed);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, index, texts, speed]);

    return (
        <span className="inline-block">
            {displayText}
            <span className="animate-pulse ml-0.5 text-accent-blue font-thin">|</span>
        </span>
    );
}

function SocialIcon({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:border-accent-blue/50 hover:scale-110 transition-all"
        >
            {icon}
        </a>
    );
}
