"use client";

import { useRef } from "react";
import { Printer, Download, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { getAssetPath } from "@/lib/utils";

export default function ResumePage() {
    const resumeRef = useRef<HTMLDivElement>(null);

    return (
        <div className="min-h-screen bg-gray-100 text-black px-2 py-16 sm:p-6 md:p-10 pb-24 print:p-0 flex justify-center items-start print:bg-white print:min-h-0 print:block">
            <title>Resume | Vetrivel Murugan P - Full Stack Developer</title>
            <meta name="description" content="Official Resume of Vetrivel Murugan P - Full Stack Developer. Clean ATS-friendly single page resume." />
            <Script id="resume-person-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Vetrivel Murugan P",
  "alternateName": ["Mr.VVM", "VVM"],
  "description": "Resume of Vetrivel Murugan P – Full Stack Developer.",
  "url": "https://mr-vvm-2005.github.io/New-portfolio/resume/",
  "jobTitle": "Full Stack Developer",
  "sameAs": [
    "https://www.linkedin.com/in/mrvvmoffical2005",
    "https://github.com/mr-vvm-2005",
    "https://mr-vvm-2005.github.io/New-portfolio/"
  ]
}` }} />
            <style jsx global>{`
                @media print {
                    @page { 
                        size: A4 portrait; 
                        margin: 0 !important; 
                    }
                    html, body, body * { 
                        background: #ffffff !important; 
                        background-color: #ffffff !important; 
                    }
                    html, body { 
                        width: 210mm !important;
                        height: 297mm !important; 
                        max-height: 297mm !important;
                        margin: 0 !important; 
                        padding: 0 !important; 
                        overflow: hidden !important;
                        -webkit-print-color-adjust: exact !important; 
                        print-color-adjust: exact !important; 
                    }
                    * { 
                        font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; 
                    }
                    h1, h2, h3, h4, .role-title { 
                        font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; 
                    }
                    #resume-content {
                        width: 210mm !important;
                        height: 297mm !important;
                        max-height: 297mm !important;
                        margin: 0 !important;
                        padding: 8mm 12mm !important;
                        box-shadow: none !important;
                        border: none !important;
                        overflow: hidden !important;
                        display: flex !important;
                        flex-direction: column !important;
                        justify-content: space-between !important;
                        background: #ffffff !important;
                        page-break-after: avoid !important;
                        page-break-before: avoid !important;
                        page-break-inside: avoid !important;
                    }
                    .print-hide, .noise-overlay, canvas { 
                        display: none !important; 
                    }
                }
            `}</style>

            {/* Controls */}
            <div className="print-hide">
                <div className="fixed top-4 left-4 sm:top-6 sm:left-6 z-50">
                    <Link href="/" className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full shadow-md hover:bg-black transition-all font-medium text-xs">
                        <ArrowLeft size={14} /> Back to Portfolio
                    </Link>
                </div>
                <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 md:gap-3">
                    <a
                        href={getAssetPath("/resume.docx")}
                        download="Vetrivel_Murugan_P_Resume.docx"
                        className="flex items-center gap-2 bg-gray-900 text-white px-3.5 py-2.5 rounded-full shadow-lg hover:bg-black transition-all font-bold text-xs"
                    >
                        <Download size={14} /> Word (.docx)
                    </a>
                    <a
                        href={getAssetPath("/resume.pdf")}
                        download="Vetrivel_Murugan_P_Resume.pdf"
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-full shadow-lg hover:bg-blue-700 transition-all font-bold text-xs"
                    >
                        <Download size={14} /> Download PDF
                    </a>
                    <button
                        onClick={() => window.print()}
                        className="hidden sm:flex items-center gap-2 bg-gray-800 text-white px-3.5 py-2.5 rounded-full shadow-lg hover:bg-gray-900 transition-all font-bold text-xs"
                    >
                        <Printer size={14} /> Print
                    </button>
                </div>
            </div>

            {/* ── A4 Responsive Resume ── */}
            <main
                ref={resumeRef}
                id="resume-content"
                className="w-full max-w-[215mm] min-h-[297mm] print:w-[210mm] print:h-[297mm] print:max-h-[297mm] bg-white shadow-2xl p-5 sm:p-8 md:p-10 print:p-0 mx-auto text-gray-900 flex flex-col justify-between relative border border-gray-200 rounded-lg print:rounded-none print:border-none print:shadow-none print:m-0"
            >
                {/* ── HEADER ── */}
                <header className="text-center border-b-2 border-blue-700 pb-3 mb-4 print:pb-1 print:mb-1.5 shrink-0">
                    <h1 className="text-2xl sm:text-3xl print:text-[17pt] font-extrabold uppercase tracking-tight text-gray-900 leading-tight mb-1 print:mb-0.5">
                        Vetrivel Murugan P
                    </h1>
                    <p className="role-title text-xs sm:text-sm print:text-[9pt] font-bold text-blue-700 uppercase tracking-widest mb-2 print:mb-1">
                        Full Stack Developer | Software Developer
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 print:gap-x-2.5 print:gap-y-0.5 text-xs sm:text-[13px] print:text-[7.7pt] text-gray-700 font-medium">
                        <span>Email: <a href="mailto:pkvetrivelvvm@gmail.com" className="text-blue-700 hover:underline">pkvetrivelvvm@gmail.com</a></span>
                        <span className="text-gray-300 hidden sm:inline print:inline">|</span>
                        <span>Location: Tenkasi, Tamil Nadu, India</span>
                        <span className="text-gray-300 hidden sm:inline print:inline">|</span>
                        <span>LinkedIn: <a href="https://linkedin.com/in/mrvvmoffical2005" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">linkedin.com/in/mrvvmoffical2005</a></span>
                        <span className="text-gray-300 hidden sm:inline print:inline">|</span>
                        <span>GitHub: <a href="https://github.com/mr-vvm-2005" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">github.com/mr-vvm-2005</a></span>
                        <span className="text-gray-300 hidden sm:inline print:inline">|</span>
                        <span>Portfolio: <a href="https://mr-vvm-2005.github.io/New-portfolio/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">mr-vvm-2005.github.io/New-portfolio/</a></span>
                    </div>
                </header>

                {/* ── BODY — natural top-to-bottom stacking ── */}
                <div className="flex flex-col gap-4 sm:gap-5 print:gap-[3px] flex-1">

                    {/* PROFESSIONAL SUMMARY */}
                    <section>
                        <h2 className="text-sm sm:text-[15px] print:text-[8.6pt] font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 print:pb-[1px] print:mb-0.5">
                            Professional Summary
                        </h2>
                        <p className="text-xs sm:text-[13.5px] print:text-[7.7pt] sm:text-justify leading-relaxed print:leading-snug text-gray-800">
                            B.Tech Information Technology student and Full Stack Developer with 3 internships and multiple live client projects. Strong expertise in building responsive, user-friendly frontend interfaces (React.js, Next.js, Tailwind CSS) alongside foundational backend &amp; RESTful API integration (Node.js, Express.js, SQL, Python). Experienced in web troubleshooting, API testing via Postman, data analytics, resolving support tickets within SLA, and delivering high-quality web solutions.
                        </p>
                    </section>

                    {/* TECHNICAL SKILLS */}
                    <section>
                        <h2 className="text-sm sm:text-[15px] print:text-[8.6pt] font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 print:pb-[1px] print:mb-0.5">
                            Technical Skills
                        </h2>
                        <div className="space-y-1.5 print:space-y-[1px] text-xs sm:text-[13.5px] print:text-[7.7pt] leading-relaxed print:leading-snug">
                            <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] print:grid-cols-[125px_1fr] gap-0.5">
                                <span className="font-bold text-gray-900">Frontend (Core):</span>
                                <span className="text-gray-800">React.js, Next.js, Tailwind CSS, HTML5, CSS3, JavaScript (ES6+), Bootstrap, Responsive Web Development</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] print:grid-cols-[125px_1fr] gap-0.5">
                                <span className="font-bold text-gray-900">Backend &amp; Databases:</span>
                                <span className="text-gray-800">Node.js, Express.js, RESTful APIs, API Integration, SQL, Relational Databases, Python</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] print:grid-cols-[125px_1fr] gap-0.5">
                                <span className="font-bold text-gray-900">Developer Tools:</span>
                                <span className="text-gray-800">Git, GitHub, VS Code, Postman, Vercel, Netlify, Figma</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] print:grid-cols-[125px_1fr] gap-0.5">
                                <span className="font-bold text-gray-900">Core Competencies:</span>
                                <span className="text-gray-800">Web Troubleshooting, Cross-Browser Debugging, Data Analytics, Data Visualization, Customer Support &amp; SLA Resolution</span>
                            </div>
                        </div>
                    </section>

                    {/* WORK EXPERIENCE */}
                    <section>
                        <h2 className="text-sm sm:text-[15px] print:text-[8.6pt] font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 print:pb-[1px] print:mb-0.5">
                            Work Experience
                        </h2>
                        <div className="space-y-3 print:space-y-[3px]">
                            {/* Freelance */}
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-1">
                                    <h3 className="text-[13px] sm:text-[14px] print:text-[8.2pt] font-bold text-gray-900">Freelance Full Stack Developer</h3>
                                    <span className="text-xs sm:text-[12.5px] print:text-[7.4pt] font-semibold text-gray-600">2025 – Present</span>
                                </div>
                                <div className="text-xs sm:text-[12.5px] print:text-[7.4pt] text-blue-700 font-semibold mb-1 print:mb-0.5">Self-Employed · Remote</div>
                                <ul className="list-disc ml-4 text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 space-y-1 print:space-y-[0.5px] leading-relaxed print:leading-snug">
                                    <li>Built and deployed 5+ client websites using React.js, Next.js, and Tailwind CSS with WhatsApp API and multilingual support.</li>
                                    <li>Founded <span className="font-semibold text-gray-900">site studio.in</span> — managed client requirements, end-to-end development, and post-launch technical support.</li>
                                </ul>
                            </div>
                            {/* IBM SkillsBuild */}
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-1">
                                    <h3 className="text-[13px] sm:text-[14px] print:text-[8.2pt] font-bold text-gray-900">Data Analytics with AI Intern</h3>
                                    <span className="text-xs sm:text-[12.5px] print:text-[7.4pt] font-semibold text-gray-600">17 August 2026 – 30 September 2026</span>
                                </div>
                                <div className="text-xs sm:text-[12.5px] print:text-[7.4pt] text-blue-700 font-semibold mb-1 print:mb-0.5">IBM SkillsBuild (in collaboration with IBM, AICTE &amp; BharatCares) · Remote</div>
                                <ul className="list-disc ml-4 text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 space-y-1 print:space-y-[0.5px] leading-relaxed print:leading-snug">
                                    <li>Completed an intensive 6-week internship program covering data analytics, data preparation, visualization, and AI fundamentals.</li>
                                    <li>Identified meaningful insights from structured data and applied analytical thinking to practical use cases for data-driven decision-making.</li>
                                </ul>
                            </div>
                            {/* Adroit */}
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-1">
                                    <h3 className="text-[13px] sm:text-[14px] print:text-[8.2pt] font-bold text-gray-900">Virtual Web &amp; Data Engineering Intern</h3>
                                    <span className="text-xs sm:text-[12.5px] print:text-[7.4pt] font-semibold text-gray-600">Mar 2026 – Apr 2026</span>
                                </div>
                                <div className="text-xs sm:text-[12.5px] print:text-[7.4pt] text-blue-700 font-semibold mb-1 print:mb-0.5">Adroit Technologies Innovative Solutions Pvt Ltd · Remote</div>
                                <ul className="list-disc ml-4 text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 space-y-1 print:space-y-[0.5px] leading-relaxed print:leading-snug">
                                    <li>Developed data visualization dashboards and diagnosed pipeline issues; documented resolution steps for team reuse.</li>
                                    <li>Collaborated via Agile/Scrum — attended stand-ups, tracked bugs, and resolved support tickets within SLA.</li>
                                </ul>
                            </div>
                            {/* IPCS */}
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-1">
                                    <h3 className="text-[13px] sm:text-[14px] print:text-[8.2pt] font-bold text-gray-900">Full Stack Development Intern</h3>
                                    <span className="text-xs sm:text-[12.5px] print:text-[7.4pt] font-semibold text-gray-600">Jul 2025</span>
                                </div>
                                <div className="text-xs sm:text-[12.5px] print:text-[7.4pt] text-blue-700 font-semibold mb-1 print:mb-0.5">IPCS Global · Tirunelveli, India</div>
                                <ul className="list-disc ml-4 text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 space-y-1 print:space-y-[0.5px] leading-relaxed print:leading-snug">
                                    <li>Built responsive React.js UIs and integrated REST APIs with Node.js/Express.js for 3 client-facing web applications.</li>
                                    <li>Tested API endpoints via Postman; debugged cross-browser issues and reduced page load time by 30%.</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* KEY PROJECTS */}
                    <section>
                        <h2 className="text-sm sm:text-[15px] print:text-[8.6pt] font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 print:pb-[1px] print:mb-0.5">
                            Key Projects
                        </h2>
                        <div className="space-y-2.5 print:space-y-[2px]">
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-1">
                                    <h3 className="text-[13px] sm:text-[14px] print:text-[8.2pt] font-bold text-gray-900">CareerNavigator — AI Career Readiness Platform</h3>
                                    <span className="text-[11px] sm:text-xs print:text-[7.3pt] text-gray-600 font-semibold">HTML5, CSS3, JavaScript, REST APIs, LLM APIs</span>
                                </div>
                                <p className="text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 leading-relaxed print:leading-tight">AI-powered career guidance app featuring resume analysis, skill gap detection &amp; roadmaps. Live: <a href="https://mr-vvm-2005.github.io/Career-Navigator/" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium break-all hover:underline">mr-vvm-2005.github.io/Career-Navigator/</a></p>
                            </div>
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-1">
                                    <h3 className="text-[13px] sm:text-[14px] print:text-[8.2pt] font-bold text-gray-900">Dental Care Appointment System</h3>
                                    <span className="text-[11px] sm:text-xs print:text-[7.3pt] text-gray-600 font-semibold">React.js, Tailwind CSS, Node.js, Express.js, REST APIs</span>
                                </div>
                                <p className="text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 leading-relaxed print:leading-tight">Medical booking application with real-time appointment scheduling &amp; REST API integration. Live: <a href="https://dental-care-appointment-booking.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium break-all hover:underline">dental-care-appointment-booking.vercel.app/</a></p>
                            </div>
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-1">
                                    <h3 className="text-[13px] sm:text-[14px] print:text-[8.2pt] font-bold text-gray-900">RSM Traders — Wholesale &amp; Retail Business Platform</h3>
                                    <span className="text-[11px] sm:text-xs print:text-[7.3pt] text-gray-600 font-semibold">HTML5, CSS3, JavaScript, Responsive Design, Netlify</span>
                                </div>
                                <p className="text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 leading-relaxed print:leading-tight">Bilingual (English/Tamil) product showcase with SEO optimization, catalog browsing &amp; WhatsApp CTA. Live: <a href="https://rsm-traders.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium break-all hover:underline">rsm-traders.netlify.app/</a></p>
                            </div>
                        </div>
                    </section>

                    {/* EDUCATION */}
                    <section>
                        <h2 className="text-sm sm:text-[15px] print:text-[8.6pt] font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 print:pb-[1px] print:mb-0.5">
                            Education
                        </h2>
                        <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs sm:text-[13.5px] print:text-[7.7pt]">
                            <div>
                                <h3 className="font-bold text-gray-900 text-[13px] sm:text-[14px] print:text-[8.2pt]">B.Tech in Information Technology</h3>
                                <div className="text-gray-700">Dr. Sivanthi Aditanar College of Engineering, Tiruchendur</div>
                            </div>
                            <div className="sm:text-right print:text-right">
                                <div className="font-semibold text-gray-900">2023 – 2027</div>
                                <div className="font-semibold text-blue-700">CGPA: 7.7</div>
                            </div>
                        </div>
                    </section>

                    {/* CERTIFICATIONS */}
                    <section>
                        <h2 className="text-sm sm:text-[15px] print:text-[8.6pt] font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 print:pb-[1px] print:mb-0.5">
                            Certifications &amp; Trainings{" "}
                            <span className="text-blue-700 font-normal normal-case tracking-normal text-xs sm:text-[13px] print:text-[7.4pt]">(25+ verified credentials)</span>
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 print:grid-cols-3 gap-x-4 gap-y-1.5 print:gap-x-3 print:gap-y-[1px] text-xs sm:text-[12.5px] print:text-[7.4pt] text-gray-800 leading-snug">
                            <div>• <span className="font-semibold text-gray-900">IBM SkillsBuild Data Analytics with AI</span> — IBM &amp; AICTE</div>
                            <div>• <span className="font-semibold text-gray-900">Docker Foundations Professional</span> — LinkedIn &amp; Docker</div>
                            <div>• <span className="font-semibold text-gray-900">Microsoft Azure AI Essentials</span> — Microsoft &amp; LinkedIn</div>
                            <div>• <span className="font-semibold text-gray-900">Software Engineering Simulation</span> — JP Morgan (Forage)</div>
                            <div>• <span className="font-semibold text-gray-900">Front End Technologies</span> — IBM &amp; Naan Mudhalvan</div>
                            <div>• <span className="font-semibold text-gray-900">SQL &amp; Relational Databases</span> — IBM Cognitive Class</div>
                            <div>• <span className="font-semibold text-gray-900">Full Stack Web Specialization</span> — NxtWave Academy</div>
                            <div>• <span className="font-semibold text-gray-900">Python for Data Science</span> — NPTEL Certification</div>
                            <div>• <span className="font-semibold text-gray-900">Python (Basic)</span> — HackerRank</div>
                            <div>• <span className="font-semibold text-gray-900">JavaScript Essentials</span> — NxtWave CCBP</div>
                            <div>• <span className="font-semibold text-gray-900">AWS Architecture Best Practices</span> — Udemy</div>
                            <div>• <span className="font-semibold text-gray-900">Cognos Analytics Virtual Internship</span> — Adroit Tech</div>
                        </div>
                    </section>

                    {/* ACHIEVEMENTS & EXTRACURRICULARS */}
                    <section>
                        <h2 className="text-sm sm:text-[15px] print:text-[8.6pt] font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 print:pb-[1px] print:mb-0.5">
                            Achievements &amp; Extracurriculars
                        </h2>
                        <ul className="list-disc ml-4 text-xs sm:text-[13px] print:text-[7.7pt] text-gray-800 space-y-1.5 print:space-y-[0.5px] leading-relaxed print:leading-snug">
                            <li>Enrolled in <span className="font-semibold text-gray-900">NxtWave CCBP 4.0 Full Stack Development Program</span> — mastering MERN stack, database design, and cloud deployments.</li>
                            <li>Founded <span className="font-semibold text-gray-900">site studio.in</span> — independently delivered client projects, technical scoping, and post-launch maintenance for 5+ local businesses.</li>
                            <li>Earned <span className="font-semibold text-gray-900">25+ verified certifications</span> from IBM, Microsoft, LinkedIn, JP Morgan, NPTEL, HackerRank, Infosys, and Udemy.</li>
                            <li>Active participant in collegiate tech symposiums, code competitions, and hackathons with strong problem-solving and debugging track record.</li>
                        </ul>
                    </section>

                </div>

                {/* ── FOOTER ── */}
                <footer className="shrink-0 pt-2.5 mt-4 print:pt-0.5 print:mt-0.5 border-t border-gray-200 flex flex-col sm:flex-row print:flex-row justify-between items-start sm:items-center gap-1 text-xs sm:text-[12.5px] print:text-[7.3pt] text-gray-600">
                    <span>Languages: <span className="font-medium text-gray-800">English (Professional) · Tamil (Native)</span></span>
                    <span>Areas of Interest: <span className="font-medium text-gray-800">Full Stack Dev · REST APIs · Software Development · Cloud Technologies · Data Analytics</span></span>
                </footer>

            </main>
        </div>
    );
}
