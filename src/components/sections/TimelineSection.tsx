"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";

interface TimelineItem {
    id: string;
    type: "Education" | "Experience" | "Academy";
    title: string;
    subtitle: string;
    location: string;
    date: string;
    details?: string | React.ReactNode;
    icon: React.ReactNode;
    badge?: string;
    completed?: boolean;
}

const timelineData: TimelineItem[] = [
    {
        id: "exp-3",
        type: "Experience",
        title: "Freelance Full Stack Developer",
        subtitle: "Self-Employed",
        location: "Remote",
        date: "2025 – Present",
        details: (
            <div className="space-y-3 text-left">
                <ul className="list-disc pl-4 space-y-1">
                    <li>Developed and deployed business websites for clients and personal projects, optimizing for speed, SEO, and responsiveness.</li>
                    <li>Built responsive UI and integrated contact forms, localization toggles, and direct customer call/WhatsApp triggers.</li>
                    <li>Created modular, production-ready website templates tailored for retail, restaurants, salons, and local businesses.</li>
                </ul>
                <div className="mt-3 pt-3 border-t border-white/10">
                    <div className="flex justify-between items-baseline mb-1">
                        <span className="font-semibold text-white">Founder & Developer — site studio.in</span>
                        <a 
                            href="https://www.instagram.com/site_studio.in/" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-accent-violet hover:underline"
                        >
                            Visit site studio.in →
                        </a>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-white/40">
                        <li>Built a freelance web development platform to offer client-focused business website solutions.</li>
                        <li>Designed and developed multiple industry-specific templates to streamline client onboarding.</li>
                    </ul>
                </div>
            </div>
        ),
        icon: <Briefcase size={18} />,
        completed: false,
    },
    {
        id: "exp-ibm",
        type: "Experience",
        title: "Data Analytics with AI Intern",
        subtitle: "IBM SkillsBuild (IBM, AICTE & BharatCares)",
        location: "Remote",
        date: "17 Aug 2026 – 30 Sep 2026",
        details: "Completed an intensive 6-week internship program covering data analytics, data preparation, visualization, and AI fundamentals. Identified actionable insights from structured data to drive practical use cases and decision-making.",
        icon: <Briefcase size={18} />,
        badge: "Internship Certificate",
        completed: true,
    },
    {
        id: "exp-2",
        type: "Experience",
        title: "Virtual Web & Data Engineering Intern",
        subtitle: "Adroit Technologies Innovative Solutions Pvt Ltd",
        location: "Remote",
        date: "Mar 2026 – Apr 2026",
        details: "Completed a virtual internship focused on web data visualisations and analytics pipelines. Built interactive dashboards, created data integration reports, and analyzed real-world business datasets.",
        icon: <Briefcase size={18} />,
        badge: "Internship Certificate",
        completed: true,
    },
    {
        id: "exp-1",
        type: "Experience",
        title: "Full Stack Development Intern",
        subtitle: "IPCS Global",
        location: "Tirunelveli",
        date: "01.07.2025 - 30.07.2025",
        details: "Successfully completed a 1-month Full Stack Development internship. Built responsive web interfaces and web application dashboards using React.js and REST APIs, working with real-world datasets.",
        icon: <Briefcase size={18} />,
        badge: "Internship Certificate",
        completed: true,
    },
    {
        id: "aca-1",
        type: "Academy",
        title: "NxtWave CCBP 4.0 Full Stack Program",
        subtitle: "Specialized Tech Academy",
        location: "Online",
        date: "2023 – 2026",
        details: "Specializing in 4.0 Technologies with a focus on Full Stack Web Development (MERN Stack).",
        icon: <Award size={18} />,
    },
    {
        id: "edu-1",
        type: "Education",
        title: "B.Tech - Information Technology",
        subtitle: "Dr. Sivanthi Aditanar College of Engineering",
        location: "Tiruchendur",
        date: "2023 – 2027",
        details: "Pursuing Bachelor of Technology in Information Technology (CGPA: 7.7), focused on Full Stack Software Development, Data Structures, and Cloud Technologies.",
        icon: <GraduationCap size={18} />,
    },
];

export default function TimelineSection() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="journey" className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
                        Journey <span className="text-accent-violet">&</span> Milestones
                    </h2>
                    <p className="text-white/40 font-mono text-xs tracking-widest uppercase">The evolution of my professional career</p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Centered Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-violet/60 via-accent-blue/25 to-transparent -translate-x-1/2" />

                    <div className="space-y-10 md:space-y-12">
                        {timelineData.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={
                                    prefersReducedMotion
                                        ? false
                                        : { opacity: 0, y: 28, x: index % 2 === 0 ? -24 : 24 }
                                }
                                whileInView={{ opacity: 1, y: 0, x: 0 }}
                                transition={{ duration: 0.65, delay: Math.min(index * 0.08, 0.3), ease: "easeOut" }}
                                viewport={{ once: true, amount: 0.15 }}
                                className={`relative flex items-center w-full ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                            >
                                {/* Content Area */}
                                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right pl-20 md:pl-0" : "md:pl-12 md:text-left pl-20 md:pl-0"}`}>
                                    <motion.div
                                        whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                                        className="glass p-6 md:p-8 rounded-3xl border border-white/5 hover:border-accent-violet/35 transition-colors group relative overflow-hidden shadow-lg shadow-black/20"
                                    >
                                        {/* Hover Gradient Background */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/10 via-transparent to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                        <div className={`relative z-10 flex flex-wrap gap-2 mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                                            <span className="inline-block px-3 py-1 rounded-full bg-accent-violet/10 text-accent-violet text-[10px] font-bold tracking-widest uppercase">
                                                {item.type} | {item.date}
                                            </span>
                                            {item.completed && (
                                                <span className="inline-block px-3 py-1 rounded-full bg-green-500/15 text-green-400 text-[10px] font-bold tracking-widest uppercase border border-green-500/20">
                                                    ✓ Completed
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="relative z-10 text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-accent-violet transition-colors">
                                            {item.title}
                                        </h3>
                                        <div className={`relative z-10 text-white/60 font-medium mb-3 flex items-center gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                                            <span className="text-accent-violet/70">{item.icon}</span>
                                            {item.subtitle}
                                        </div>
                                        <div className="relative z-10 text-sm text-white/40 mb-3">{item.location}</div>
                                        {item.details && (
                                            <div className="relative z-10 text-sm text-white/55 leading-relaxed font-light mb-4">{item.details}</div>
                                        )}
                                        {item.badge && (
                                            <span className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-blue/10 text-accent-blue text-[10px] font-bold tracking-widest uppercase border border-accent-blue/20">
                                                🏅 {item.badge}
                                            </span>
                                        )}
                                    </motion.div>
                                </div>

                                {/* Timeline Dot with Icon */}
                                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass border border-accent-violet/40 flex items-center justify-center bg-[#0D0D1A] z-20 shadow-[0_0_20px_rgba(139,92,246,0.25)] group">
                                    <div className="text-accent-violet group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    {/* Animated Pulse Ring */}
                                    {!prefersReducedMotion && (
                                        <div className="absolute inset-0 rounded-full border border-accent-violet/40 animate-ping opacity-20" />
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
