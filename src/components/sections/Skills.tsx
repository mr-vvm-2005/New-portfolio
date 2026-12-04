"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Sparkles, Workflow } from "lucide-react";

interface SkillItem {
    name: string;
    emoji?: string;
    icon?: React.ReactNode;
    category: string;
    level: number;
    color: string;
}

const skills: SkillItem[] = [
    // Frontend
    { name: "React.js",          emoji: "⚛️", category: "Frontend", level: 85, color: "#61DAFB" },
    { name: "Next.js",           emoji: "▲",  category: "Frontend", level: 80, color: "#ffffff" },
    { name: "Tailwind CSS",      emoji: "💨", category: "Frontend", level: 88, color: "#06B6D4" },
    { name: "HTML5",             emoji: "🌐", category: "Frontend", level: 95, color: "#E34F26" },
    { name: "CSS3",              emoji: "🎨", category: "Frontend", level: 90, color: "#1572B6" },
    { name: "JavaScript (ES6+)", emoji: "⚡", category: "Frontend", level: 85, color: "#F7DF1E" },
    { name: "Bootstrap",         emoji: "🅱️", category: "Frontend", level: 80, color: "#7952B3" },
    // Backend
    { name: "Node.js",           emoji: "🟢", category: "Backend",  level: 80, color: "#339933" },
    { name: "Express.js",        emoji: "🚂", category: "Backend",  level: 78, color: "#888888" },
    { name: "Python",            emoji: "🐍", category: "Backend",  level: 75, color: "#3776AB" },
    { name: "SQL",               emoji: "🗄️", category: "Backend",  level: 75, color: "#4479A1" },
    { name: "RESTful APIs",      emoji: "🔗", category: "Backend",  level: 82, color: "#FF6B35" },
    // Tools
    { name: "Git",               emoji: "🔧", category: "Tools",    level: 85, color: "#F05032" },
    { name: "GitHub",            emoji: "🐙", category: "Tools",    level: 85, color: "#ffffff" },
    { name: "VS Code",           emoji: "💻", category: "Tools",    level: 90, color: "#007ACC" },
    { name: "Figma",             emoji: "🖌️", category: "Tools",    level: 75, color: "#F24E1E" },
    { name: "Vercel",            emoji: "▲",  category: "Tools",    level: 80, color: "#ffffff" },
    { name: "Postman",           emoji: "📮", category: "Tools",    level: 78, color: "#FF6C37" },
    // AI & Workflows
    {
        name: "Prompt Engineering",
        icon: <Sparkles size={24} className="text-[#8b5cf6]" />,
        category: "AI & Workflows",
        level: 75,
        color: "#8b5cf6",
    },
    {
        name: "AI Automation",
        icon: <Workflow size={24} className="text-[#00D4FF]" />,
        category: "AI & Workflows",
        level: 75,
        color: "#00D4FF",
    },
];

export default function Skills() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="skills" className="py-24 px-6 bg-[#0c0c0c]/50">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Technical <span className="text-accent-blue">Arsenal</span></h2>
                    <p className="text-white/40">Technologies I use to bring ideas to life</p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
                    {skills.map((skill, index) => (
                        <SkillCard
                            key={skill.name}
                            skill={skill}
                            index={index}
                            reducedMotion={!!prefersReducedMotion}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function SkillCard({
    skill,
    index,
    reducedMotion,
}: {
    skill: SkillItem;
    index: number;
    reducedMotion: boolean;
}) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 200, damping: 20 });
    const springY = useSpring(y, { stiffness: 200, damping: 20 });
    const rotateX = useTransform(springY, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(springX, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div style={{ perspective: 900 }}>
            <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.4) }}
                whileHover={reducedMotion ? undefined : { y: -6, scale: 1.03 }}
                viewport={{ once: true, amount: 0.1 }}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="glass h-full p-5 sm:p-6 rounded-3xl flex flex-col items-center justify-center text-center group cursor-default border border-white/[0.07] hover:border-accent-blue/40 relative overflow-hidden shadow-lg shadow-black/25 transition-colors duration-300"
            >
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-300 blur-2xl pointer-events-none"
                    style={{ backgroundColor: skill.color }}
                />

                {/* Icon / Emoji */}
                <div
                    className="text-2xl mb-2 z-10 select-none transition-transform duration-300 group-hover:scale-110 flex items-center justify-center h-8"
                    style={{ transform: "translateZ(18px)" }}
                >
                    {skill.icon ? skill.icon : skill.emoji}
                </div>

                <div
                    className="text-sm sm:text-base font-bold mb-1 z-10 text-white"
                    style={{ transform: "translateZ(14px)" }}
                >
                    {skill.name}
                </div>

                {/* Category badge */}
                <div className="text-[9px] uppercase tracking-widest text-white/40 z-10 px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 mb-4">
                    {skill.category}
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden z-10 mt-auto">
                    <motion.div
                        initial={reducedMotion ? { width: `${skill.level}%` } : { width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.2, delay: 0.25 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] rounded-full"
                    />
                </div>
            </motion.div>
        </div>
    );
}
