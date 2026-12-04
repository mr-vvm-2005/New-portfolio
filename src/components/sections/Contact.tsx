"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Send, MapPin, Linkedin, Github, Instagram, Twitter, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useRef, useState } from "react";

/**
 * CONTACT FORM CONFIGURATION (Static GitHub Pages Compatible)
 * -----------------------------------------------------------
 * Option A (Recommended - Web3Forms, free & instant):
 *   1. Go to https://web3forms.com/ and enter pkvetrivelvvm@gmail.com to get your Access Key.
 *   2. Paste it below in WEB3FORMS_ACCESS_KEY (or set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in GitHub repo secrets/env).
 *
 * Option B (Formspree):
 *   1. Create a form at https://formspree.io/ targeting pkvetrivelvvm@gmail.com.
 *   2. Paste your endpoint URL (e.g. "https://formspree.io/f/xxxxxxx") in FORMSPREE_ENDPOINT below.
 *
 * Option C (Default Fallback - FormSubmit.co):
 *   If both placeholders below remain empty, the form uses https://formsubmit.co/ajax/pkvetrivelvvm@gmail.com.
 *   Note: On the very first submission, FormSubmit sends a one-time activation email to pkvetrivelvvm@gmail.com
 *   which must be confirmed before messages are delivered.
 */
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";
const RECIPIENT_EMAIL = "pkvetrivelvvm@gmail.com";

interface FormValues {
    name: string;
    email: string;
    subject: string;
    message: string;
    botcheck: string; // Honeypot field for spam protection
}

interface FieldErrors {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
}

const initialValues: FormValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
    const prefersReducedMotion = useReducedMotion();
    const [values, setValues] = useState<FormValues>(initialValues);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const submittingLockRef = useRef(false);

    const validate = (form: FormValues): FieldErrors => {
        const errs: FieldErrors = {};
        if (form.name.trim().length < 2) {
            errs.name = "Please enter your full name (at least 2 characters).";
        }
        if (!EMAIL_REGEX.test(form.email.trim())) {
            errs.email = "Please enter a valid email address.";
        }
        if (form.subject.trim().length < 3) {
            errs.subject = "Please enter a brief subject (at least 3 characters).";
        }
        if (form.message.trim().length < 10) {
            errs.message = "Please enter a message of at least 10 characters.";
        }
        return errs;
    };

    const handleChange = (field: keyof FormValues, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        if (field !== "botcheck" && fieldErrors[field]) {
            setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
        }
        if (submitError) setSubmitError("");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Prevent duplicate submissions
        if (submittingLockRef.current || isSubmitting) return;

        // Honeypot spam check: silently ignore bots without claiming delivery
        if (values.botcheck.trim() !== "") {
            setSubmitError("Submission blocked by spam protection.");
            return;
        }

        const errs = validate(values);
        if (Object.keys(errs).length > 0) {
            setFieldErrors(errs);
            return;
        }

        submittingLockRef.current = true;
        setIsSubmitting(true);
        setSubmitError("");
        setIsSubmitted(false);

        try {
            let delivered = false;
            let serviceError = "";

            if (WEB3FORMS_ACCESS_KEY) {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        name: values.name.trim(),
                        email: values.email.trim(),
                        subject: `[Portfolio] ${values.subject.trim()}`,
                        message: values.message.trim(),
                        from_name: "Mr.vvm Portfolio Contact",
                        botcheck: values.botcheck,
                    }),
                });
                const data = await response.json().catch(() => ({}));
                if (response.ok && data?.success === true) {
                    delivered = true;
                } else {
                    serviceError = data?.message || "Unable to deliver message via Web3Forms. Please try again.";
                }
            } else if (FORMSPREE_ENDPOINT) {
                const response = await fetch(FORMSPREE_ENDPOINT, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        name: values.name.trim(),
                        email: values.email.trim(),
                        subject: values.subject.trim(),
                        message: values.message.trim(),
                    }),
                });
                const data = await response.json().catch(() => ({}));
                if (response.ok && data?.ok !== false) {
                    delivered = true;
                } else {
                    serviceError = data?.errors?.[0]?.message || data?.error || "Unable to deliver message via Formspree.";
                }
            } else {
                // Default fallback: FormSubmit.co AJAX endpoint
                const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        name: values.name.trim(),
                        email: values.email.trim(),
                        _replyto: values.email.trim(),
                        _subject: `[Portfolio] ${values.subject.trim()}`,
                        subject: values.subject.trim(),
                        message: values.message.trim(),
                        _template: "table",
                        _captcha: "false",
                    }),
                });
                const data = await response.json().catch(() => ({}));
                const isSuccessFlag = data?.success === true || data?.success === "true";
                if (response.ok && isSuccessFlag) {
                    delivered = true;
                } else {
                    serviceError =
                        data?.message ||
                        "Message delivery could not be confirmed. If this is a newly deployed form, please confirm the activation email in your inbox or email pkvetrivelvvm@gmail.com directly.";
                }
            }

            if (delivered) {
                setIsSubmitted(true);
                setValues(initialValues);
                setFieldErrors({});
            } else {
                setSubmitError(serviceError);
            }
        } catch {
            setSubmitError("Network error while sending your message. Please check your internet connection or email pkvetrivelvvm@gmail.com directly.");
        } finally {
            submittingLockRef.current = false;
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Let&apos;s <span className="text-accent-blue">Connect</span>
                        </h2>
                        <p className="text-white/60 text-base md:text-lg mb-10 max-w-md leading-relaxed">
                            Whether you have a question, a project idea, or an opportunity to collaborate, my inbox is always open.
                        </p>

                        <div className="space-y-7">
                            <ContactItem
                                icon={<Mail className="text-accent-blue" />}
                                label="Email"
                                value={RECIPIENT_EMAIL}
                                href={`mailto:${RECIPIENT_EMAIL}`}
                            />
                            <ContactItem
                                icon={<MapPin className="text-accent-violet" />}
                                label="Location"
                                value="Tenkasi, Tamil Nadu, India"
                            />
                        </div>

                        <div className="mt-14">
                            <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-white/35 mb-5">
                                Social Ecosystem
                            </h3>
                            <div className="flex flex-wrap gap-4">
                                <SocialLink href="https://www.linkedin.com/in/mrvvmoffical2005" label="LinkedIn" icon={<Linkedin size={20} />} />
                                <SocialLink href="https://github.com/mr-vvm-2005" label="GitHub" icon={<Github size={20} />} />
                                <SocialLink href="https://x.com/vetrivelvvm" label="X (Twitter)" icon={<Twitter size={20} />} />
                                <SocialLink href="https://www.instagram.com/mr.vvm_official/" label="Instagram" icon={<Instagram size={20} />} />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="glass p-6 sm:p-8 md:p-10 rounded-[2rem] border border-white/10 shadow-2xl shadow-black/30 relative"
                    >
                        {isSubmitted ? (
                            <motion.div
                                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center text-center py-14 px-4"
                            >
                                <div className="w-20 h-20 bg-emerald-500/15 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-6">
                                    <CheckCircle2 size={36} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-white">Message Delivered!</h3>
                                <p className="text-white/60 text-sm sm:text-base max-w-sm mb-8">
                                    Thank you for reaching out. Your message has been sent to <span className="text-white font-medium">{RECIPIENT_EMAIL}</span> and I&apos;ll get back to you soon.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setIsSubmitted(false)}
                                    className="px-6 py-2.5 rounded-full glass border border-white/15 text-xs font-bold uppercase tracking-widest text-white/80 hover:text-white hover:border-accent-blue/50 transition-all"
                                >
                                    Send Another Message
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} noValidate className="space-y-5">
                                {/* Honeypot anti-spam field (hidden from human users) */}
                                <div className="hidden" aria-hidden="true">
                                    <label htmlFor="contact-botcheck">Leave this field empty</label>
                                    <input
                                        id="contact-botcheck"
                                        type="text"
                                        name="botcheck"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={values.botcheck}
                                        onChange={(e) => handleChange("botcheck", e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <InputGroup
                                        id="contact-name"
                                        label="Full Name"
                                        placeholder="Vetrivel / John Doe"
                                        name="name"
                                        value={values.name}
                                        error={fieldErrors.name}
                                        disabled={isSubmitting}
                                        onChange={(v) => handleChange("name", v)}
                                    />
                                    <InputGroup
                                        id="contact-email"
                                        label="Email Address"
                                        placeholder="you@example.com"
                                        type="email"
                                        name="email"
                                        value={values.email}
                                        error={fieldErrors.email}
                                        disabled={isSubmitting}
                                        onChange={(v) => handleChange("email", v)}
                                    />
                                </div>

                                <InputGroup
                                    id="contact-subject"
                                    label="Subject"
                                    placeholder="Project inquiry or collaboration"
                                    name="subject"
                                    value={values.subject}
                                    error={fieldErrors.subject}
                                    disabled={isSubmitting}
                                    onChange={(v) => handleChange("subject", v)}
                                />

                                <div className="space-y-2">
                                    <label htmlFor="contact-message" className="block text-xs uppercase tracking-widest text-white/50 ml-1 font-semibold">
                                        Message <span className="text-accent-blue">*</span>
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={5}
                                        required
                                        disabled={isSubmitting}
                                        value={values.message}
                                        onChange={(e) => handleChange("message", e.target.value)}
                                        aria-invalid={Boolean(fieldErrors.message)}
                                        className={`w-full bg-white/[0.04] border rounded-2xl px-5 py-3.5 text-sm sm:text-base text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue/70 transition-all resize-none disabled:opacity-60 ${
                                            fieldErrors.message ? "border-red-400/70" : "border-white/10"
                                        }`}
                                        placeholder="Tell me about your project, role, or idea..."
                                    />
                                    {fieldErrors.message && (
                                        <p className="text-xs text-red-400 ml-1">{fieldErrors.message}</p>
                                    )}
                                </div>

                                {submitError && (
                                    <div
                                        role="alert"
                                        className="flex items-start gap-3 text-red-300 text-xs sm:text-sm bg-red-500/10 border border-red-500/25 rounded-2xl p-4 leading-relaxed"
                                    >
                                        <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-400" />
                                        <div>
                                            <p>{submitError}</p>
                                            <a
                                                href={`mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(values.subject || "Portfolio Inquiry")}`}
                                                className="inline-block mt-1.5 text-accent-cyan underline hover:text-white transition-colors"
                                            >
                                                Or email {RECIPIENT_EMAIL} directly →
                                            </a>
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6C63FF] to-[#564ef2] text-white font-bold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-[#6C63FF]/35 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 border border-white/15 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" />
                                            Sending Message...
                                        </>
                                    ) : (
                                        <>
                                            Send Message <Send size={17} />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>

            {/* Background Decorative Element */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-violet/5 rounded-full blur-[150px] -z-10 translate-x-1/3 translate-y-1/3 pointer-events-none" />
        </section>
    );
}

function ContactItem({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
    const content = (
        <div className="flex items-center gap-5 group cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-near-black transition-all duration-300 shrink-0">
                {icon}
            </div>
            <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-white/35 mb-0.5">{label}</div>
                <div className="text-white font-medium group-hover:text-accent-blue transition-colors break-all">{value}</div>
            </div>
        </div>
    );

    return href ? <a href={href}>{content}</a> : content;
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-white/60 hover:text-white hover:border-accent-blue/50 hover:bg-accent-blue/10 hover:-translate-y-0.5 transition-all"
        >
            {icon}
        </a>
    );
}

function InputGroup({
    id,
    label,
    placeholder,
    type = "text",
    name,
    value,
    error,
    disabled,
    onChange,
}: {
    id: string;
    label: string;
    placeholder: string;
    type?: string;
    name: string;
    value: string;
    error?: string;
    disabled?: boolean;
    onChange: (val: string) => void;
}) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="block text-xs uppercase tracking-widest text-white/50 ml-1 font-semibold">
                {label} <span className="text-accent-blue">*</span>
            </label>
            <input
                id={id}
                type={type}
                name={name}
                required
                disabled={disabled}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                aria-invalid={Boolean(error)}
                className={`w-full bg-white/[0.04] border rounded-2xl px-5 py-3.5 text-sm sm:text-base text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue/70 transition-all disabled:opacity-60 ${
                    error ? "border-red-400/70" : "border-white/10"
                }`}
                placeholder={placeholder}
            />
            {error && <p className="text-xs text-red-400 ml-1">{error}</p>}
        </div>
    );
}
