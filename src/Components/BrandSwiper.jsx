"use client"

import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'

export default function BrandSwiper() {
    const clients = [
        { name: 'Client 1', logo: '/brand/1.webp' },
        { name: 'Client 2', logo: '/brand/2.webp' },
        { name: 'Client 3', logo: '/brand/3.webp' },
        { name: 'Client 4', logo: '/brand/4.webp' },
        { name: 'Client 5', logo: '/brand/5.webp' },
        { name: 'Client 6', logo: '/brand/6.webp' },
        { name: 'Client 7', logo: '/brand/7.webp' },
        { name: 'Client 8', logo: '/brand/8.webp' },
        { name: 'Client 9', logo: '/brand/9.webp' },
        { name: 'Client 10', logo: '/brand/10.webp' },
    ];

    return (
        <section className="bg-white">
            <div className="max-w-7xl mx-auto px-4">
                {/* H2 - using your 32px global style */}
                <h2 className="text-[#082236] text-center mb-12 uppercase tracking-widest font-bold">
                    Our Key Clients in UAE
                </h2>

                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={10}
                    slidesPerView={2}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        640: { slidesPerView: 3 },
                        1024: { slidesPerView: 5 },
                    }}
                    className="flex items-center"
                >
                    {clients.map((client, index) => (
                        <SwiperSlide key={index} className="flex justify-center items-center">
                            <div className="relative h-30 w-full transition-all duration-500 ">
                                <Image
                                    src={client.logo}
                                    alt={client.name}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}