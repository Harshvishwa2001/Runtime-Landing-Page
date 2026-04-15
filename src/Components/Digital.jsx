import Image from 'next/image'
import React from 'react'

export default function Digital() {
    const services = [
        { src: '/Image/Marketing.png', alt: 'Social Media' },
    ];

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT SIDE: IMAGE GRID BOX */}
                    <div className="relative">
                        {/* Decorative background element */}
                        <div className="absolute inset-0 bg-[#2290ab]/5 -m-6 rounded-3xl -z-10 transform rotate-3" />
                        <Image
                            src={'/Image/Marketing.png'}
                            alt={"Marketing"}
                            width={400}
                            height={500}
                            className="w-full h-full object-contain"
                        />
                    </div>

                    {/* RIGHT SIDE: CONTENT */}
                    <div className="flex flex-col gap-6">
                        <span className="sub-h2 text-[#2290ab] uppercase font-bold tracking-[0.2em]">
                            Result-Driven Digital Advertising Agency Dubai
                        </span>

                        <h2 className="text-[#082236] leading-tight uppercase">
                            Empowering Brands Through <br />
                            <span className="text-[#2290ab]">Innovative Solutions</span>
                        </h2>

                        <div className="space-y-4">
                            <p className="p1 text-slate-700 leading-relaxed">
                                <span className="font-bold text-[#082236]">Runtime Solutions</span> is a one-stop digital marketing company in Dubai that handles all your creative, UI/UX Development, Social Media, and Digital Transformation needs.
                            </p>

                            <p className="p1 text-slate-700">
                                Our business solutions range from large data-intensive portals to visually breathtaking interactive sites.
                            </p>

                            <p className="p1 text-slate-700">
                                As a creative digital marketing agency, we stay ahead of the latest digital trends to craft strategies that deliver real results, helping our clients grow and succeed in the digital world.
                            </p>
                        </div>

                        {/* Stats or Trust Markers */}
                        <div className="flex gap-10 pt-6">
                            <div>
                                <p className="text-3xl font-extrabold text-[#082236]">100%</p>
                                <p className="text-[10px] uppercase tracking-widest text-[#2290ab] font-bold">Success Rate</p>
                            </div>
                            <div className="h-12 w-px bg-slate-200" />
                            <div>
                                <p className="text-3xl font-extrabold text-[#082236]">24/7</p>
                                <p className="text-[10px] uppercase tracking-widest text-[#2290ab] font-bold">Expert Support</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}