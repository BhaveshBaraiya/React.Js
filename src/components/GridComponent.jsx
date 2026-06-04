import React from 'react';

const IMAGE_CARD_DATA = [
    {
        title: "Enterprise Web Development",
        desc: "Building robust, scalable applications with TYPO3 and MERN stack.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Figma to React Architecture",
        desc: "Transforming design prototypes into pixel-perfect, modular code.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
    },
    {
        title: "Performance Optimization",
        desc: "Strategies to achieve perfect scores in Lighthouse metrics.",
        image: "https://itsbaraiya.github.io/BB.github.io/img/BBB.jpg"
    },
    {
        title: "Technical Consulting",
        desc: "Expert guidance for your software architecture and project roadmap.",
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800&auto=format&fit=crop"
    }
];

export const FeaturesGrid = () => {
    return (
        <section className="w-full bg-white py-20 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                
                <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-extrabold text-tertiary sm:text-4xl">
                            Expertise & Capabilities
                        </h2>
                        <p className="mt-4 text-lg text-secondary">
                            Professional solutions designed to deliver measurable business results.
                        </p>
                    </div>
                    <button 
                        type="button"
                        className="w-fit whitespace-nowrap rounded-md bg-primary px-8 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
                    >
                        Learn More
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {IMAGE_CARD_DATA.map((card, index) => (
                        <div 
                            key={index} 
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-secondary/10 bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="relative aspect-[3/2] w-full overflow-hidden">
                                <img 
                                    src={card.image} 
                                    alt={card.title}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 object-center"
                                    loading="lazy"
                                />
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="mb-2 text-lg font-bold text-tertiary">
                                    {card.title}
                                </h3>
                                <p className="text-sm text-secondary">
                                    {card.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};