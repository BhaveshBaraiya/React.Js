import React from 'react';

export const RightImageFeature = ({ title, description, image, buttonText, onButtonClick }) => {
    return (
        <section className="w-full bg-quaternary py-20 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                 <div className="flex flex-col justify-center">
                    <h2 className="mb-6 text-3xl font-extrabold text-tertiary sm:text-4xl">
                        Enterprise Web Solutions
                    </h2>
                    <p className="mb-8 text-lg leading-relaxed text-secondary">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto explicabo iusto sed quisquam deleniti fuga beatae consequatur rerum vitae reiciendis? Voluptate id sit dolores odit aut! Atque iste assumenda sequi.
                    </p>
                        <button 
                            type="button"
                            aria-label="Learn more about our enterprise web solutions"
                            className="w-fit rounded-md bg-primary px-8 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
                        >
                            Button
                        </button>
                </div>

                <div className="relative w-full overflow-hidden rounded-2xl shadow-xl">
                    <img 
                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" 
                        alt="Enterprise Web Solutions"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
};