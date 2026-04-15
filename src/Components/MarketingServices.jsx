import Image from 'next/image';
import React from 'react';

const TechCard = ({ title, description, image, spanClass }) => (
    <div className={`${spanClass} relative group overflow-hidden bg-linear-to-b from-white/8 to-transparent border border-white/10 p-8 rounded-[2.5rem] flex flex-col gap-6 transition-all duration-700 hover:shadow-[0_20px_80px_-20px_rgba(34,144,171,0.3)] hover:-translate-y-2`}>

        {/* Image Container with Glass Overlay */}
        <div className="relative rounded-4xl overflow-hidden aspect-10/8 w-full bg-[#050505] transition-all duration-700">
            <Image
                src={image}
                alt={title}
                fill
                className="object-contain transition-all duration-1000 group-hover:scale-105 group-hover:rotate-1"
            />
        </div>

        <div className="space-y-4 px-2 relative z-10">
            {/* Title with Character Spacing and dynamic color */}
            <h3 className="text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#2290ab] transition-colors duration-500">
                {title}
            </h3>

            {/* Description with improved line-height */}
            <p className="text-base text-slate-400 leading-relaxed max-w-md group-hover:text-slate-300 transition-colors duration-500">
                {description}
            </p>

            {/* Dynamic CTA Arrow (Next-Level Polish) */}
            <div className="flex items-center gap-2 text-[#2290ab] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 pt-2">
                <span className="text-xs font-bold uppercase tracking-widest">Explore Service</span>
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
        </div>

        {/* Subtle Background Texture inside card */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </div>
);

export default function MarketingServices() {
    return (
        <section className="relative w-full py-32 px-6 bg-[#010101] overflow-hidden font-raleway">
            {/* Main Orb */}
            <div className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] bg-[#2290ab]/15 blur-[160px] rounded-full animate-pulse -z-10" />
            {/* Secondary Orb */}
            <div className="absolute bottom-[10%] -left-[5%] w-[400px] h-[400px] bg-[#2290ab]/5 blur-[120px] rounded-full -z-10" />

            {/* Global Noise Overlay for a high-end feel */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            <div className="max-w-7xl mx-auto relative z-10">

                {/* HEADLINE SECTION - Enhanced Spacing and Visual Weight */}
                <div className="text-center mb-24 space-y-6">
                    <div className="inline-block px-4 py-1.5 rounded-full border border-[#2290ab]/30 bg-[#2290ab]/5 text-[#2290ab] text-[10px] uppercase tracking-[0.3em] font-bold mb-2">
                        Strategic Agency
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9]">
                        Digital Strategies <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#2290ab] to-[#2290ab] animate-gradient-x">
                            Built For Growth
                        </span>
                    </h1>

                    <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
                        Empowering <span className="text-white font-medium">UAE brands</span> with data-driven marketing solutions that bridge the gap between imagination and measurable ROI.
                    </p>
                </div>

                {/* THE DESIGNER GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

                    <TechCard
                        spanClass="lg:col-span-3"
                        title="Search Engine Optimization"
                        description="Dominate the first page of Google.ae with hyper-local SEO strategies designed to capture high-intent traffic."
                        image="/Image/seo.png"
                    />

                    <TechCard
                        spanClass="lg:col-span-3"
                        title="High-End Web Development"
                        description="Turn visitors into customers with visually breathtaking, lightning-fast websites built for the modern digital landscape."
                        image="/Image/webdevelop.png"
                    />

                    <TechCard
                        spanClass="lg:col-span-3"
                        title="Social Media Management"
                        description="Build a loyal community in Dubai and beyond with creative storytelling and data-backed content strategies."
                        image="/Image/socialmedia.png"
                    />

                    <TechCard
                        spanClass="lg:col-span-3"
                        title="Performance Marketing"
                        description="Scale your revenue with precision-targeted Meta and Google Ads campaigns that prioritize conversions over clicks."
                        image="/Image/market.png"
                    />

                </div>
            </div>
        </section>
    );
}