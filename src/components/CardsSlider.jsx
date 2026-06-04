import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const CARD_DATA = [
    {
        tag: "Development",
        title: "React Server Components",
        description: "Exploring the performance benefits of shifting rendering to the server in Next.js 14.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
        link: "#"
    },
    {
        tag: "Design",
        title: "Mastering Tailwind V4",
        description: "How the new CSS-first engine changes the way we build utility-first architectures.",
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800&auto=format&fit=crop",
        link: "#"
    },
    {
        tag: "Architecture",
        title: "Micro-Frontends",
        description: "Scaling large enterprise applications by decoupling frontend deployments. Scaling large enterprise applications by decoupling frontend deployments. Scaling large enterprise applications by decoupling frontend deployments.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
        link: "#"
    },
    {
        tag: "Performance",
        title: "Web Vitals Optimization",
        description: "Actionable strategies to get perfect 100s across Lighthouse metrics.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
        link: "#"
    }
];

export const CardsSlider = () => {
    const [paginationEl, setPaginationEl] = useState(null);
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        handleResize();
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section 
            className="w-full bg-quaternary py-20 lg:py-32"
            style={{
                "--swiper-pagination-color": "var(--color-primary)",
                "--swiper-pagination-bullet-inactive-color": "var(--color-secondary)",
                "--swiper-pagination-bullet-inactive-opacity": "0.3",
                "--swiper-pagination-bullet-size": "10px",
                "--swiper-pagination-bullet-horizontal-gap": "8px",
            }}
        >
            <div className="mx-auto max-w-[95rem] px-6 sm:px-24 lg:px-36">
                
                <div className="mb-12 text-center md:text-left">
                    <h2 className="text-3xl font-extrabold text-tertiary sm:text-4xl">Latest Insights</h2>
                    <p className="mt-4 text-lg text-secondary">Discover thoughts, strategies, and technical deep-dives.</p>
                </div>

                <div className="relative w-full">
                    
                    <button className="cards-prev absolute -left-12 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-lg ring-1 ring-secondary/10 transition-all hover:bg-primary hover:text-white sm:flex lg:-left-20">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </button>

                    <button className="cards-next absolute -right-12 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-lg ring-1 ring-secondary/10 transition-all hover:bg-primary hover:text-white sm:flex lg:-right-20">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>

                    <Swiper
                        key={isMobile ? 'mobile' : 'desktop'}
                        modules={[Autoplay, Pagination, Navigation]}
                        autoHeight={isMobile} 
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        pagination={{ 
                            el: paginationEl,
                            clickable: true,
                        }}
                        navigation={{
                            prevEl: '.cards-prev',
                            nextEl: '.cards-next',
                        }}
                        loop={true}
                        breakpoints={{
                            320: { slidesPerView: 1, spaceBetween: 20 },
                            768: { slidesPerView: 2, spaceBetween: 30 },
                            1280: { slidesPerView: 3, spaceBetween: 40 },
                        }}
                        className="w-full !py-8 !px-4 sm:!px-6 -mx-4 sm:-mx-6"
                    >
                        {CARD_DATA.map((card, index) => (
                            <SwiperSlide key={index} className="!h-auto flex">
                                <div className="group flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-secondary/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                    
                                    <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden">
                                        <img 
                                            src={card.image} 
                                            alt={card.title}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </div>
                                    
                                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                                        <span className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
                                            {card.tag}
                                        </span>
                                        <h3 className="mb-3 text-xl font-bold text-tertiary">
                                            {card.title}
                                        </h3>
                                        <p className="mb-6 flex-1 text-base text-secondary">
                                            {card.description}
                                        </p>
                                        <div className="mt-auto pt-4">
                                            <a 
                                                href={card.link}
                                                className="inline-flex items-center font-semibold text-primary transition-colors hover:text-primary/80"
                                            >
                                                Read Article
                                                <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="mt-4 flex w-full items-center justify-center">
                    <div 
                        ref={(node) => setPaginationEl(node)} 
                        className="swiper-pagination !relative !bottom-0 flex w-full items-center justify-center"
                    ></div>
                </div>

            </div>
        </section>
    );
};