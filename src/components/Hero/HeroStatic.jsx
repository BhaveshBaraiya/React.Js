import React from 'react';

export const HeroStatic = () => {
    return (
        <section id="home" className="relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden bg-tertiary">            
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWEhX49xKY-h6PvAImU1GFxsqIHKaoIrOAEw&s" 
                    alt="Deep space cosmic background" 
                    className="h-full w-full object-cover object-center opacity-40"
                    fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-tertiary/80 via-tertiary/50 to-tertiary"></div>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl">
                    Architecting the <span className="text-primary">Universe</span> of Web
                </h1>
                <p className="mx-auto mb-10 max-w-2xl text-lg text-secondary sm:text-xl">
                    Hi, I'm Bhavesh Baraiya. I build minimalist, impactful, and high-performance full-stack solutions for the modern web.
                </p>
                
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <a 
                        href="#portfolio" 
                        className="w-full rounded-md bg-primary px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-primary/30 sm:w-auto"
                    >
                        Explore My Work
                    </a>
                    <a 
                        href="#contact" 
                        className="w-full rounded-md border border-secondary/30 bg-white/5 px-8 py-3 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 sm:w-auto"
                    >
                        Get in Touch
                    </a>
                </div>
            </div>
        </section>
    );
};