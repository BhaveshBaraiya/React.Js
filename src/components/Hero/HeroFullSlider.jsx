import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const SLIDES = [
    {
        title: "Web Solutions",
        subtitle: "Enterprise solutions engineered for scale and speed.",
        image: "https://thumbs.dreamstime.com/b/online-shopping-website-laptop-screen-female-hands-typing-51465695.jpg",
    },
    {
        title: "Seamless Figma to Code",
        subtitle: "Pixel-perfect translations into modular React architectures.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWEhX49xKY-h6PvAImU1GFxsqIHKaoIrOAEw&s",
    }
];

export const HeroFullSlider = () => {
    const [paginationEl, setPaginationEl] = useState(null);

    return (
        <section 
            id="home" 
            className="flex h-screen min-h-[600px] w-full flex-col"
            style={{
                "--swiper-pagination-color": "var(--color-primary)",
                "--swiper-pagination-bullet-inactive-color": "var(--color-secondary)",
                "--swiper-pagination-bullet-inactive-opacity": "0.3",
                "--swiper-pagination-bullet-size": "10px",
                "--swiper-pagination-bullet-horizontal-gap": "8px",
            }}
        >
            <div className="relative w-full flex-1 overflow-hidden">
                <Swiper
                    modules={[Autoplay, Pagination, Navigation, EffectFade]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    pagination={{ 
                        el: paginationEl,
                        clickable: true,
                    }}
                    navigation={{
                        prevEl: '.swiper-button-prev-custom',
                        nextEl: '.swiper-button-next-custom',
                    }}
                    loop={true}
                    className="h-full w-full"
                >
                    <button className="swiper-button-prev-custom absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-md transition-all hover:bg-primary hover:text-white sm:flex lg:left-6">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </button>

                    <button className="swiper-button-next-custom absolute right-0 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-md transition-all hover:bg-primary hover:text-white sm:flex lg:right-6">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>

                    {SLIDES.map((slide, index) => (
                        <SwiperSlide key={index} className="relative h-full w-full">
                            <div className="absolute inset-0 z-0">
                                <img 
                                    src={slide.image} 
                                    alt={slide.title} 
                                    className="h-full w-full object-cover opacity-50"
                                    loading={index === 0 ? "eager" : "lazy"}
                                    fetchPriority={index === 0 ? "high" : "auto"}
                                    decoding={index === 0 ? "sync" : "async"}
                                />
                                <div className="absolute inset-0 bg-tertiary/60"></div>
                            </div>
                            
                            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center sm:px-6">
                                <h2 className="mb-4 text-5xl font-bold text-white md:text-7xl">
                                    {slide.title}
                                </h2>
                                <p className="mb-8 max-w-xl text-lg text-secondary md:text-2xl">
                                    {slide.subtitle}
                                </p>
                                <a 
                                    href="#contact" 
                                    className="rounded-md bg-primary px-8 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-primary/90"
                                >
                                    Let's Collaborate
                                </a>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="flex h-16 w-full shrink-0 items-center justify-center bg-white">
                <div 
                    ref={(node) => setPaginationEl(node)} 
                    className="swiper-pagination !relative !bottom-0 w-full flex items-center justify-center"
                ></div>
            </div>
        </section>
    );
};