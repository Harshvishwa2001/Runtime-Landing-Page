'use client'
import React, { useState } from 'react';

const Rocket = ({ className, delay }) => (
    <div
        className={`absolute text-3xl animate-float pointer-events-none ${className}`}
        style={{ animationDelay: delay }}
    >
        🚀
    </div>
);

export default function ContactPage() {

    return (
        <div className="min-h-screen bg-white font-raleway overflow-hidden relative">

            {/* 1. THE AMBIANCE (Background) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)`,
                    backgroundSize: '60px 60px'
                }} />

            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#2290ab]/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/5 blur-[120px] rounded-full" />

            <Rocket className="top-20 left-[5%] rotate-[-45deg] opacity-20" delay="0s" />
            <Rocket className="bottom-40 right-[8%] rotate-[20deg] opacity-30 scale-150" delay="2s" />

            <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">

                {/* 2. ASYMMETRICAL HEADER */}
                <div className="mb-20">
                    <span className="text-[#2290ab] font-black uppercase tracking-[0.4em] text-xs">Mission Control</span>
                    <h1 className="text-6xl md:text-8xl font-black text-[#082236] uppercase tracking-tighter leading-[0.8] mt-4">
                        Ready to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2290ab] to-slate-500">
                            Blast Off?
                        </span>
                    </h1>
                    <p className="text-slate-500 mt-8 max-w-lg text-lg font-medium">
                        Stop waiting for growth. Start engineering it. Reach out and let's build your brand's digital supremacy together.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* 3. THE INTERACTIVE CONTACT FORM */}
                    <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[3.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#2290ab]/5 rounded-bl-[5rem] transition-all group-hover:w-40 group-hover:h-40" />

                        <form className="relative z-10 space-y-4 group/form max-w-4xl mx-auto p-4">
                            {/* BACKGROUND LAYER - Radial Blue Depth */}
                            <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#238fab]/5 rounded-full blur-[120px] pointer-events-none" />

                            {/* SYSTEM HEADER - Minimalist Data Strip */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-[#238fab] rounded-full shadow-[0_0_8px_#238fab]" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#082236]">Contact US</span>
                                    </div>
                                    <div className="h-[1px] w-full bg-gradient-to-r from-[#238fab] to-transparent" />
                                </div>
                            </div>

                            {/* INPUT GRID - Using the #238fab accent for focus and depth */}
                            <div className="grid md:grid-cols-2 gap-3">

                                {/* Identity Card */}
                                <div className="group/field relative bg-white border border-slate-100 rounded-xl p-5 transition-all duration-300 hover:border-[#238fab]/30 focus-within:ring-1 focus-within:ring-[#238fab] focus-within:shadow-[0_0_20px_rgba(35,143,171,0.1)]">
                                    <label className="flex items-center gap-2 mb-3 text-[9px] font-bold uppercase tracking-widest text-[#238fab]">
                                        Identity Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="YOUR FULL NAME"
                                        className="w-full bg-transparent outline-none text-black font-medium text-sm placeholder:text-slate-300 uppercase tracking-tight"
                                    />
                                </div>

                                {/* Organization Card */}
                                <div className="group/field relative bg-white border border-slate-100 rounded-xl p-5 transition-all duration-300 hover:border-[#238fab]/30 focus-within:ring-1 focus-within:ring-[#238fab] focus-within:shadow-[0_0_20px_rgba(35,143,171,0.1)]">
                                    <label className="flex items-center gap-2 mb-3 text-[9px] font-bold uppercase tracking-widest text-[#238fab]">
                                        Buisness Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="ORGANIZATION"
                                        className="w-full bg-transparent outline-none text-black font-medium text-sm placeholder:text-slate-300 uppercase tracking-tight"
                                    />
                                </div>

                                {/* Secure Link Card */}
                                <div className="group/field relative bg-white border border-slate-100 rounded-xl p-5 transition-all duration-300 hover:border-[#238fab]/30 focus-within:ring-1 focus-within:ring-[#238fab] focus-within:shadow-[0_0_20px_rgba(35,143,171,0.1)]">
                                    <label className="flex items-center gap-2 mb-3 text-[9px] font-bold uppercase tracking-widest text-[#238fab]">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="EMAIL ADDRESS"
                                        className="w-full bg-transparent outline-none text-black font-medium text-sm placeholder:text-slate-300 uppercase tracking-tight"
                                    />
                                </div>

                                {/* Phone Card */}
                                <div className="group/field relative bg-white border border-slate-100 rounded-xl p-5 transition-all duration-300 hover:border-[#238fab]/30 focus-within:ring-1 focus-within:ring-[#238fab] focus-within:shadow-[0_0_20px_rgba(35,143,171,0.1)]">
                                    <label className="flex items-center gap-2 mb-3 text-[9px] font-bold uppercase tracking-widest text-[#238fab]">
                                        Phone Number
                                    </label>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-black text-[#082236] border-r border-slate-100 pr-3">+91</span>
                                        <input
                                            type="tel"
                                            placeholder="PHONE"
                                            className="w-full bg-transparent outline-none text-black font-medium text-sm placeholder:text-slate-300 tracking-tight"
                                        />
                                    </div>
                                </div>

                                {/* Mission Briefing - Full Width Blue-Glass */}
                                <div className="md:col-span-2 relative group/field bg-white border border-slate-100 rounded-2xl p-8 transition-all duration-300 hover:border-[#238fab]/30">
                                    <div className="flex justify-between items-center mb-6">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#238fab]">What services are you looking for ?</label>
                                    </div>
                                    <textarea
                                        rows="4"
                                        placeholder="DESCRIBE YOUR SERVICES..."
                                        className="w-full bg-transparent outline-none text-[#082236] font-semibold text-lg placeholder:text-slate-300 resize-none leading-relaxed tracking-tight"
                                    ></textarea>

                                    {/* Corner Accent */}
                                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-transparent to-slate-50 rounded-br-2xl" />
                                </div>
                            </div>

                            {/* CALL TO ACTION - New #238fab Primary Style */}
                            <div className="pt-8">
                                <button className="relative w-full group/btn overflow-hidden rounded-xl bg-[#082236] py-6 transition-all duration-500 hover:shadow-[0_0_40px_rgba(35,143,171,0.4)] cursor-pointer">
                                    {/* Internal Blue Shine */}
                                    <div className="absolute inset-0 bg-[#238fab] translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-700 ease-in-out opacity-90" />

                                    <div className="relative flex justify-center items-center gap-4">
                                        <span className="text-white font-black uppercase tracking-[0.6em] text-[11px] group-hover/btn:tracking-[0.8em] transition-all duration-500">
                                            Submit
                                        </span>
                                        <div className="h-[1px] w-8 bg-white/30 group-hover/btn:w-12 transition-all" />
                                        <span className="text-xl group-hover/btn:scale-125 transition-transform duration-500">🚀</span>
                                    </div>
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* 4. FLOATING INFO CARDS */}
                    <div className="lg:col-span-5 flex flex-col gap-6 lg:pt-12">
                        <div className="p-8 bg-white/40 backdrop-blur-xl border border-white rounded-[2.5rem] shadow-xl hover:-translate-y-2 transition-transform">
                            <h4 className="text-[#2290ab] font-black text-xs uppercase tracking-widest mb-4">Base Coordinates</h4>
                            <p className="text-[#082236] font-bold text-lg leading-snug">
                                Business Bay, Dubai,<br /> United Arab Emirates
                            </p>
                        </div>

                        <div className="p-8 bg-[#082236] rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                            <div className="absolute -right-4 -bottom-4 text-6xl opacity-10 group-hover:rotate-12 transition-transform">📞</div>
                            <h4 className="text-slate-400 font-black text-xs uppercase tracking-widest mb-4">Direct Comms</h4>
                            <p className="text-white font-bold text-2xl">+971 4 000 0000</p>
                            <p className="text-slate-400 font-medium">info@runtimesolutions.com</p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-[2rem] flex items-center justify-between px-10 border border-slate-100">
                            <div>
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-300 overflow-hidden">
                                            <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[10px] font-bold text-[#082236] mt-2 uppercase">Trusted by 250+ Brands</p>
                            </div>
                            <div className="text-3xl font-black text-[#2290ab]">4.9/5</div>
                        </div>
                    </div>

                </div>
            </div>

            <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(var(--tw-rotate)); }
          50% { transform: translateY(-30px) rotate(var(--tw-rotate)); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
}