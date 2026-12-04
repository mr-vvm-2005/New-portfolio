"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
    { id: "about", label: "About" },
    { id: "journey", label: "Journey" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certifications" },
    { id: "contact", label: "Contact" },
] as const;

export default function Navbar() {
    const prefersReducedMotion = useReducedMotion();
    const [activeSection, setActiveSection] = useState<string>("about");
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navLockRef = useRef(false);
    const menuContainerRef = useRef<HTMLDivElement>(null);

    // Track scroll state & active section reliably
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);

            const scrollMarker = window.scrollY + window.innerHeight * 0.35;
            let current = NAV_ITEMS[0].id as string;

            for (const item of NAV_ITEMS) {
                const el = document.getElementById(item.id);
                if (el && el.offsetTop <= scrollMarker) {
                    current = item.id;
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on Escape or outside click
    useEffect(() => {
        if (!mobileOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMobileOpen(false);
        };

        const handleOutside = (e: PointerEvent) => {
            if (
                menuContainerRef.current &&
                !menuContainerRef.current.contains(e.target as Node)
            ) {
                setMobileOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        document.addEventListener("pointerdown", handleOutside);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("pointerdown", handleOutside);
        };
    }, [mobileOpen]);

    const handleNavClick = useCallback(
        (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
            e.preventDefault();

            // Prevent accidental double-taps
            if (navLockRef.current) return;
            navLockRef.current = true;
            setTimeout(() => {
                navLockRef.current = false;
            }, 350);

            setActiveSection(id);
            setMobileOpen(false);

            const target = document.getElementById(id);
            if (target) {
                // Slight delay when closing mobile drawer so scroll isn't interrupted
                requestAnimationFrame(() => {
                    target.scrollIntoView({
                        behavior: prefersReducedMotion ? "auto" : "smooth",
                        block: "start",
                    });
                });
            }
        },
        [prefersReducedMotion]
    );

    return (
        <header
            ref={menuContainerRef}
            className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 py-4 sm:py-5 pointer-events-none"
        >
            <nav
                aria-label="Primary Navigation"
                className="max-w-7xl mx-auto flex justify-between items-center gap-3"
            >
                {/* Brand Logo */}
                <motion.a
                    href="#"
                    aria-label="Mr.vvm Home"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    onClick={() => setMobileOpen(false)}
                    className="pointer-events-auto cursor-pointer group flex items-center gap-2.5 shrink-0 touch-manipulation rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan px-1 py-1"
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] flex items-center justify-center text-white text-sm font-black shadow-lg shadow-[#6C63FF]/30 group-hover:shadow-[#00D4FF]/30 transition-shadow">
                        V
                    </div>
                    <span className="hidden sm:inline text-xl font-bold tracking-tighter text-white">
                        Mr.vvm
                        <span className="text-accent-blue group-hover:text-accent-cyan transition-colors">.</span>
                    </span>
                </motion.a>

                {/* Desktop Floating Pill Navigation */}
                <div
                    className={`hidden md:flex items-center gap-1.5 pointer-events-auto glass px-3 py-2 rounded-full border transition-all duration-300 backdrop-blur-md ${
                        scrolled
                            ? "border-white/15 bg-[#0D0D1A]/80 shadow-2xl shadow-black/50"
                            : "border-white/10 shadow-xl"
                    }`}
                >
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.id;
                        const isHovered = hoveredItem === item.id;

                        return (
                            <motion.a
                                key={item.id}
                                href={`#${item.id}`}
                                onClick={(e) => handleNavClick(e, item.id)}
                                onMouseEnter={() => setHoveredItem(item.id)}
                                onMouseLeave={() => setHoveredItem(null)}
                                whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                                aria-current={isActive ? "page" : undefined}
                                className={`relative px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold transition-colors duration-200 touch-manipulation select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                                    isActive
                                        ? "text-white"
                                        : "text-white/60 hover:text-white active:text-accent-cyan"
                                }`}
                            >
                                {/* Glowing background pill for active section */}
                                {isActive && (
                                    <motion.span
                                        layoutId="activeDesktopNavBg"
                                        transition={
                                            prefersReducedMotion
                                                ? { duration: 0 }
                                                : { type: "spring", stiffness: 360, damping: 30 }
                                        }
                                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/15 shadow-[0_0_16px_rgba(108,99,255,0.25)] -z-10"
                                    />
                                )}

                                <span className="relative z-10">{item.label}</span>

                                {/* Animated underline / glowing indicator */}
                                {(isActive || isHovered) && (
                                    <motion.span
                                        layoutId={isActive ? "activeDesktopUnderline" : undefined}
                                        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
                                        animate={{ scaleX: 1, opacity: 1 }}
                                        exit={{ scaleX: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] shadow-[0_0_8px_rgba(0,212,255,0.7)] origin-center"
                                    />
                                )}
                            </motion.a>
                        );
                    })}
                </div>

                {/* Mobile Menu Toggle Button (44x44px touch target) */}
                <motion.button
                    type="button"
                    aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-nav-drawer"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                    className={`md:hidden pointer-events-auto min-w-[44px] min-h-[44px] px-3.5 rounded-full glass border flex items-center justify-center gap-2 text-white transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                        mobileOpen
                            ? "border-accent-cyan/50 bg-white/10 text-accent-cyan"
                            : "border-white/15 hover:border-white/30 active:bg-white/15"
                    }`}
                >
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
                        {mobileOpen ? "Close" : "Menu"}
                    </span>
                    {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                </motion.button>
            </nav>

            {/* Mobile Slide-Down Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        id="mobile-nav-drawer"
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="md:hidden pointer-events-auto mt-3 mx-auto max-w-md glass bg-[#0D0D1A]/95 backdrop-blur-xl rounded-3xl border border-white/15 p-3 shadow-2xl shadow-black/70"
                    >
                        <div className="flex flex-col gap-1.5">
                            {NAV_ITEMS.map((item) => {
                                const isActive = activeSection === item.id;

                                return (
                                    <motion.a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        onClick={(e) => handleNavClick(e, item.id)}
                                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                                        aria-current={isActive ? "page" : undefined}
                                        className={`min-h-[44px] px-4 py-3 rounded-2xl flex items-center justify-between text-xs uppercase tracking-[0.18em] font-bold transition-all duration-150 touch-manipulation select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                                            isActive
                                                ? "bg-gradient-to-r from-[#6C63FF]/25 to-[#00D4FF]/15 text-white border border-accent-blue/40 shadow-inner"
                                                : "text-white/70 hover:text-white hover:bg-white/[0.06] active:bg-white/15 active:text-accent-cyan border border-transparent"
                                        }`}
                                    >
                                        <span>{item.label}</span>
                                        <span
                                            className={`w-2 h-2 rounded-full transition-all ${
                                                isActive
                                                    ? "bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]"
                                                    : "bg-white/15"
                                            }`}
                                        />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

