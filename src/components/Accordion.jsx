import React, { useState } from 'react';

const ACCORDION_DATA = [
    {
        title: "How do you handle performance optimization?",
        content: "I focus on code splitting, lazy loading images, and optimizing asset delivery. Using Next.js and React, I ensure we hit 90+ scores on Core Web Vitals consistently."
    },
    {
        title: "What is your approach to TYPO3 development?",
        content: "I specialize in building custom extensions, secure integrations, and high-performance frontend architectures for TYPO3 enterprise environments."
    },
    {
        title: "Do you offer post-launch maintenance?",
        content: "Yes. I provide ongoing support, bug fixing, and continuous performance monitoring to ensure your digital products stay competitive and secure."
    }
];

export const Accordion = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="w-full bg-white py-20 lg:py-32">
            <div className="mx-auto max-w-3xl px-6">
                <h2 className="mb-12 text-center text-3xl font-extrabold text-tertiary sm:text-4xl">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                    {ACCORDION_DATA.map((item, index) => {
                        const isActive = openIndex === index;
                        
                        return (
                            <div 
                                key={index} 
                                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                                    isActive 
                                        ? 'border-primary bg-white shadow-md' 
                                        : 'border-secondary/10 bg-quaternary hover:border-primary/30'
                                }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isActive ? null : index)}
                                    aria-expanded={isActive}
                                    className={`flex w-full items-center justify-between p-6 text-left font-bold transition-colors ${
                                        isActive ? 'text-primary' : 'text-tertiary'
                                    }`}
                                >
                                    {item.title}
                                    <span className={`transform transition-transform duration-300 ${isActive ? 'rotate-180 text-primary' : 'text-secondary'}`}>
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </span>
                                </button>
                                
                                <div 
                                    className={`grid transition-all duration-300 ease-in-out ${isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="px-6 pb-6 text-secondary leading-relaxed">
                                            {item.content}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};