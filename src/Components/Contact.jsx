'use client'
import { useRouter } from 'next/navigation';
import React from 'react';

const Rocket = ({ className, delay }) => (
    <div className={`absolute text-2xl animate-float ${className}`} style={{ animationDelay: delay }}>
        🚀
    </div>
);

export default function Contact() {
    const router = useRouter();
    return (
        <section className="relative w-full py-24 lg:py-32 overflow-hidden bg-whites font-raleway">

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(192,66,40,0.20),transparent_70%)]" />

            {/* 2. FLOATING ROCKETS (The "Uniqueness" Factor) */}
            <div className="absolute inset-0 pointer-events-none">
                <Rocket className="top-10 left-[10%] opacity-40 scale-75 rotate-[-45deg]" delay="0s" />
                <Rocket className="top-20 right-[15%] opacity-60 rotate-[15deg]" delay="1s" />
                <Rocket className="bottom-20 left-[15%] opacity-50 scale-110 rotate-[-120deg]" delay="2.5s" />
                <Rocket className="bottom-32 right-[10%] opacity-30 scale-90 rotate-[45deg]" delay="1.5s" />
                <Rocket className="top-1/2 left-1/4 opacity-20 scale-50" delay="3s" />
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">

                {/* 3. CONTENT HEADER */}
                <div className="space-y-6">
                    <h2 className="text-5xl md:text-7xl font-black text-black leading-tight uppercase tracking-tighter">
                        Let's Build Something <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#238fab]/80 to-[#000000]">
                            Great Together
                        </span>
                    </h2>

                    <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Take the first step toward smarter collaboration and seamless
                        workflows tailored for modern teams.
                    </p>
                </div>

                {/* 4. PREMIUM CTA BUTTON */}
                <div className="mt-12">
                    <button onClick={()=> router.push('/contactus')} className="group relative inline-flex items-center justify-center px-12 py-5 font-bold text-white transition-all duration-300 bg-[#238fab]/80 rounded-full hover:bg-[#238fab] cursor-pointer">
                        <span className="relative z-10 uppercase tracking-widest text-sm">Contact Us</span>
                        {/* Subtle glow effect on hover */}
                        <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                </div>

            </div>

           
        </section>
    );
}