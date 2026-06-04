import React from 'react';

export const Newsletter = () => {
    return (
        <section className="w-full bg-white py-20 lg:py-32">
            <div className="mx-auto max-w-4xl px-6 text-center">
                
                <div className="mb-8">
                    <h2 className="mb-4 text-3xl font-extrabold text-tertiary sm:text-4xl">
                        Stay in the Loop
                    </h2>
                    <p className="text-lg text-secondary">
                        Get my latest thoughts on web architecture, React performance, and freelance tips delivered directly to your inbox.
                    </p>
                </div>

                <form 
                    action="#" 
                    className="mx-auto flex w-full max-w-md flex-col gap-4 sm:flex-row"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <label htmlFor="email" className="sr-only">Email address</label>
                    
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                        className="flex-1 rounded-md border border-secondary/20 bg-quaternary px-4 py-3 text-tertiary placeholder:text-secondary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    
                    <button
                        type="submit"
                        className="rounded-md bg-primary px-6 py-3 font-semibold text-white transition-all hover:bg-primary/90 focus:ring-2 focus:ring-primary/50 focus:outline-none"
                    >
                        Subscribe
                    </button>
                </form>

                <p className="mt-4 text-xs text-secondary/60">
                    No spam, just pure value. Unsubscribe at any time.
                </p>

            </div>
        </section>
    );
};