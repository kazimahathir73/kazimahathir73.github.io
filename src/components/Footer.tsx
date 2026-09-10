import { person } from '../data';
import { Github, Mail, ExternalLink, Linkedin, BookOpen, GraduationCap } from 'lucide-react';

function CrunchbaseIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 32 32"
            fill="currentColor"
            className={className}
        >
            <path d="M9.808 19.080c0.321 0.15 0.697 0.237 1.093 0.237 1.060 0 1.974-0.625 2.393-1.527l0.007-0.016h2.074c-0.509 2.035-2.321 3.518-4.48 3.518-2.547 0-4.611-2.064-4.611-4.611s2.065-4.611 4.611-4.611c2.159 0 3.971 1.483 4.473 3.486l0.007 0.032h-2.074c-0.426-0.918-1.34-1.543-2.399-1.543-1.456 0-2.637 1.181-2.637 2.637 0 1.060 0.625 1.974 1.527 2.393l0.016 0.007z" />
            <path fillRule="evenodd" clipRule="evenodd" d="M23.985 20.136c-0.376 0.325-0.815 0.592-1.294 0.777l-0.030 0.010c-0.494 0.197-1.066 0.312-1.664 0.312-0.96 0-1.851-0.294-2.588-0.797l0.016 0.010v0.475h-1.887v-13.209h1.874v5.136c0.634-0.434 1.403-0.719 2.233-0.786l0.017-0.001h0.337c0.002 0 0.005 0 0.007 0 2.533 0 4.586 2.053 4.586 4.586 0 1.393-0.621 2.64-1.601 3.481l-0.006 0.005zM23.707 16.68c0 0.017 0.001 0.037 0.001 0.057 0 1.452-1.177 2.629-2.629 2.629s-2.629-1.177-2.629-2.629c0-1.452 1.177-2.629 2.629-2.629 0.477 0 0.925 0.127 1.311 0.35l-0.013-0.007c0.784 0.451 1.309 1.277 1.331 2.226l0 0.003z" />
        </svg>
    );
}

const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
    return (
        <footer className="relative bg-[#d1d5db] border-t-8 border-black overflow-hidden font-sans">
            <div className="absolute inset-0 pointer-events-none opacity-40" style={{ backgroundImage: 'radial-gradient(black 2px, transparent 0)', backgroundSize: '30px 30px' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative z-10">
                <div className="comic-panel p-8 md:p-12 bg-white mb-8">
                    <div className="grid sm:grid-cols-3 gap-12">
                        {/* Brand */}
                        <div className="space-y-4">
                            <div className="text-5xl font-bangers tracking-widest text-black">
                                KMR<span className="text-[#ff0066]">.</span>
                            </div>
                            <p className="text-black/80 font-medium text-lg leading-relaxed max-w-xs italic border-l-4 border-black/10 pl-4">
                                {person.title}<br />
                                {person.tagline}
                            </p>
                        </div>

                        {/* Links */}
                        <div>
                            <p className="font-bangers text-2xl tracking-widest text-black mb-4">NAVIGATION</p>
                            <div className="space-y-2">
                                {[
                                    { label: 'Home', href: '#home' },
                                    { label: 'Ventures', href: '#ventures' },
                                    { label: 'Research', href: '#research' },
                                    { label: 'Experience', href: '#experience' },
                                    { label: 'News', href: '#news' },
                                    { label: 'Contact', href: '#contact' },
                                ].map(link => (
                                    <button
                                        key={link.href}
                                        onClick={() => scrollTo(link.href)}
                                        className="block text-black font-bold uppercase tracking-wider hover:text-[#b8ff00] transition-colors"
                                    >
                                        <span className="hover:bg-black hover:text-[#b8ff00] px-2 py-1 transition-all">{link.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Ventures */}
                        <div>
                            <p className="font-bangers text-2xl tracking-widest text-black mb-4">VENTURES</p>
                            <div className="space-y-3">
                                {/* <a href="https://www.zynotech.io/" target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-black font-bold uppercase tracking-wider hover:text-[#b8ff00] group transition-colors">
                                    <span className="group-hover:bg-black group-hover:text-[#b8ff00] px-2 py-1 transition-all">Zynotech Intelligence</span> <ExternalLink size={14} className="text-black group-hover:text-[#b8ff00]" />
                                </a> */}
                                <a href="https://www.talksign.co/" target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-black font-bold uppercase tracking-wider hover:text-[#00e5ff] group transition-colors">
                                    <span className="group-hover:bg-black group-hover:text-[#00e5ff] px-2 py-1 transition-all">TalkSign</span> <ExternalLink size={14} className="text-black group-hover:text-[#00e5ff]" />
                                </a>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 mt-8 border-t-4 border-black/10 pt-6">
                                <a href={person.github} target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 bg-black flex items-center justify-center transform hover:scale-110 hover:-rotate-6 transition-all group">
                                    <Github size={20} className="text-[#b8ff00] group-hover:text-[#ff0066]" />
                                </a>
                                <a href={person.linkedin} target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 bg-black flex items-center justify-center transform hover:scale-110 hover:rotate-6 transition-all group">
                                    <Linkedin size={20} className="text-[#b8ff00] group-hover:text-[#00e5ff]" />
                                </a>
                                <a href={person.researchgate} target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 bg-black flex items-center justify-center transform hover:scale-110 hover:-rotate-6 transition-all group">
                                    <BookOpen size={20} className="text-[#b8ff00] group-hover:text-[#ff0066]" />
                                </a>
                                <a href={person.googlescholar} target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 bg-black flex items-center justify-center transform hover:scale-110 hover:rotate-6 transition-all group">
                                    <GraduationCap size={20} className="text-[#b8ff00] group-hover:text-[#00e5ff]" />
                                </a>
                                <a href={person.crunchbase} target="_blank" rel="noopener noreferrer" title="Crunchbase Profile"
                                    className="w-10 h-10 bg-black flex items-center justify-center transform hover:scale-110 hover:-rotate-6 transition-all group">
                                    <CrunchbaseIcon size={20} className="text-[#b8ff00] group-hover:text-[#ff0066]" />
                                </a>
                                <a href={`mailto:${person.email}`}
                                    className="w-10 h-10 bg-black flex items-center justify-center transform hover:scale-110 hover:rotate-6 transition-all group">
                                    <Mail size={20} className="text-[#b8ff00] group-hover:text-[#00e5ff]" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-bangers text-xl text-black">
                    <span className="tracking-widest drop-shadow-[1px_1px_0px_rgba(255,255,255,1)]">
                        © 2026 KAZI MAHATHIR RAHMAN · ALL RIGHTS RESERVED
                    </span>
                    <span className="bg-[#b8ff00] text-black px-4 py-1 border-2 border-black transform -rotate-1 tracking-widest">
                        DHAKA, BANGLADESH
                    </span>
                </div>
            </div>
        </footer>
    );
}
