import React from 'react';

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-tertiary text-white py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-4">
                        <a href="/" className="inline-block">
                            <img 
                                src="https://bhavesh-baraiya-dev.vercel.app/images/logo.png"
                                alt="Bhavesh Baraiya Logo" 
                                className="h-12 w-auto object-contain brightness-0 invert" 
                            />
                        </a>
                        <p className="text-secondary text-sm leading-relaxed max-w-xs">
                            Full-stack developer crafting high-performance enterprise solutions and pixel-perfect React architectures.
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-6 font-semibold uppercase tracking-wider text-primary">Services</h4>
                        <ul className="space-y-4 text-sm text-secondary">
                            <li><a href="#solutions" className="hover:text-white transition-colors">Web Solutions</a></li>
                            <li><a href="#figma" className="hover:text-white transition-colors">Figma to Code</a></li>
                            <li><a href="#bug-fixing" className="hover:text-white transition-colors">Bug Fixing</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-6 font-semibold uppercase tracking-wider text-primary">Company</h4>
                        <ul className="space-y-4 text-sm text-secondary">
                            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                            <li><a href="#projects" className="hover:text-white transition-colors">Portfolio</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-6 font-semibold uppercase tracking-wider text-primary">Connect</h4>
                        <ul className="space-y-4 text-sm text-secondary">
                            <li><a href="https://linkedin.com/in/bhaveshbaraiya" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a></li>
                            <li><a href="https://github.com/bhaveshbaraiya" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
                            <li><a href="mailto:hello@bhaveshbaraiya.com" className="hover:text-white transition-colors">Email Me</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 flex flex-col items-center justify-between gap-4 text-xs text-secondary/60 sm:flex-row">
                    <p>© {currentYear} Bhavesh Baraiya. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};