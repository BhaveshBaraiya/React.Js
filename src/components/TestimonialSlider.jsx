import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const TESTIMONIAL_DATA = [
    {
        quote: "Bhavesh delivered our platform ahead of schedule. The code quality and attention to detail were exceptional.",
        name: "Sarah Jenkins",
        role: "CTO, TechFlow Solutions",
        image: "https://i.pravatar.cc/150?u=sarah"
    },
    {
        quote: "The best developer we've worked with. He turned our complex Figma designs into a pixel-perfect reality.",
        name: "Mark Thompson",
        role: "Founder, Creative Agency",
        image: "https://i.pravatar.cc/150?u=mark"
    },
    {
        quote: "Professional, reliable, and incredibly talented. Our site speed improved by 200% after his optimization.",
        name: "Elena Rodriguez",
        role: "Head of Product, E-commerce Co.",
        image: "https://i.pravatar.cc/150?u=elena"
    }
];

export const TestimonialSlider = () => {
    const [paginationEl, setPaginationEl] = useState(null);

    return (
        <section 
            className="w-full bg-quaternary py-20 lg:py-32"
            style={{
                "--swiper-pagination-color": "var(--color-primary)",
                "--swiper-pagination-bullet-inactive-color": "var(--color-secondary)",
                "--swiper-pagination-bullet-inactive-opacity": "0.3",
            }}
        >
            <div className="mx-auto max-w-5xl px-16 lg:px-24 relative">
                
                <h2 className="mb-16 text-center text-3xl font-extrabold text-tertiary sm:text-4xl">
                    What Partners Say
                </h2>

                <button className="testimonial-prev absolute left-0 top-1/2 z-20 h-12 w-12 -translate-y-1/2 rounded-full bg-white shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>

                <button className="testimonial-next absolute right-0 top-1/2 z-20 h-12 w-12 -translate-y-1/2 rounded-full bg-white shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>

                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    loop={true}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    pagination={{ el: paginationEl, clickable: true }}
                    navigation={{
                        prevEl: '.testimonial-prev',
                        nextEl: '.testimonial-next',
                    }}
                    className="px-4"
                >
                    {TESTIMONIAL_DATA.map((item, index) => (
                        <SwiperSlide key={index}>
                            <blockquote className="flex flex-col items-center text-center">
                                {/* Quote Icon */}
                                <div className="mb-6 text-primary">
                                    <svg className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V4H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V4H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                                    </svg>
                                </div>
                                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-full mb-8 border-4 border-white shadow-md" />
                                <p className="mb-8 text-xl font-medium leading-relaxed text-tertiary sm:text-2xl">
                                    {item.quote}
                                </p>
                                <footer className="mt-auto">
                                    <cite className="not-italic">
                                        <div className="font-bold text-primary text-lg">{item.name}</div>
                                        <div className="text-sm text-secondary">{item.role}</div>
                                    </cite>
                                </footer>
                            </blockquote>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div 
                    ref={(node) => setPaginationEl(node)} 
                    className="swiper-pagination !relative !mt-12 flex w-full items-center justify-center"
                ></div>
            </div>
        </section>
    );
}; 