import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const SPLIT_SLIDES = [
    {
        tag: "Freelance Services",
        title: "Frontend Bug Fixing",
        description: "Squashing complex state bugs and responsive layout issues with clean, maintainable code. The slider automatically adjusts height perfectly.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGEhbXIzRXq8x-0YKr5uew6M5g7_0gscG_z8HNZJiQxykcKbpLp-HkgpZ2cg&s",
    },
    {
        tag: "MERN Stack",
        title: "RFP AI Platform",
        description: "AI-driven proposals, collaborative dashboards, and real-time analytics built from scratch.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZbRmm2ytky-H8x_YfdYfOtvV_-THs8cQrzw&s",
    }
];

export const HeroSplitSlider = () => {
    return (
        <section id="home" className="w-full bg-quaternary pt-20 pb-12 lg:pt-32 lg:pb-24">
            <div 
                className="relative mx-auto max-w-[90rem] px-4 sm:px-12 lg:px-24"
                style={{
                    "--swiper-pagination-color": "var(--color-primary)",
                    "--swiper-pagination-bullet-inactive-color": "var(--color-secondary)",
                    "--swiper-pagination-bullet-inactive-opacity": "0.3",
                    "--swiper-pagination-bullet-size": "10px",
                    "--swiper-pagination-bullet-horizontal-gap": "6px"
                }}
            >
                
                <button className="swiper-button-prev-custom absolute flex justify-center left-0 top-1/2 z-10 h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-md transition-all hover:bg-primary hover:text-white sm:flex lg:left-6">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>

                <button className="swiper-button-next-custom absolute right-0 top-1/2 z-10 flex justify-center h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-md transition-all hover:bg-primary hover:text-white sm:flex lg:right-6">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>

                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    spaceBetween={30}
                    autoHeight={true}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    pagination={{ 
                        el: '.swiper-pagination-custom',
                        clickable: true,
                    }}
                    navigation={{
                        prevEl: '.swiper-button-prev-custom',
                        nextEl: '.swiper-button-next-custom',
                    }}
                    loop={true}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                    }}
                    className="rounded-2xl bg-white shadow-xl"
                >
                    {SPLIT_SLIDES.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-2 lg:gap-16 lg:p-16">
                                
                                <div className="order-2 flex flex-col justify-center text-center lg:order-1 lg:text-left">
                                    <span className="mb-3 text-sm font-bold uppercase tracking-wider text-primary">
                                        {slide.tag}
                                    </span>
                                    <h2 className="mb-6 text-4xl font-extrabold text-tertiary sm:text-5xl">
                                        {slide.title}
                                    </h2>
                                    <p className="mb-8 text-lg leading-relaxed text-secondary">
                                        {slide.description}
                                    </p>
                                    <div>
                                        <a 
                                            href="#projects" 
                                            className="inline-flex rounded-md bg-tertiary px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-primary"
                                        >
                                            View Details
                                        </a>
                                    </div>
                                </div>

                                <div className="order-1 flex items-center justify-center lg:order-2">
                                    <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-lg lg:max-w-none">
                                        <img src={slide.image} alt={slide.title}
                                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                            loading={index === 0 ? "eager" : "lazy"}
                                            fetchPriority={index === 0 ? "high" : "auto"}                                            
                                            decoding={index === 0 ? "sync" : "async"}
                                        />
                                    </div>
                                </div>
                                
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="swiper-pagination-custom mt-8 flex w-full justify-center"></div>

            </div>
        </section>
    );
};