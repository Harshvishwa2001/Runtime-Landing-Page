import Image from 'next/image'
import React from 'react'

export default function Hero() {
    return (
        <section className="relative w-full min-h-screen pt-32 pb-16 lg:pt-48 lg:pb-32 px-6 bg-white overflow-hidden font-raleway">

            {/* 1. UNIQUE BACKGROUND: The Tech Grid */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg'), linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)`,
                    backgroundSize: '100%, 80px 80px'
                }} />

            {/* Floating Atmosphere Orbs */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#2290ab]/10 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-12 gap-16 items-center">

                    {/* LEFT CONTENT (Asymmetrical Column Span) */}
                    <div className="lg:col-span-7 flex flex-col gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 shadow-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2290ab] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2290ab]"></span>
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#082236]">
                                    Dubai's Growth Engine
                                </span>
                            </div>

                            <h1 className="text-6xl lg:text-[65px] font-black text-[#082236] leading-[0.9] uppercase tracking-tighter">
                                TRANSFORM YOUR BRAND WITH
                                <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2290ab] to-[#082236]">BEST DIGITAL </span> <br />
                                MARKETING AGENCY DUBAI
                            </h1>
                        </div>

                        <p className="text-slate-500 text-lg lg:text-xl max-w-xl leading-relaxed font-medium">
                            Runtime Solutions engineers high-performance ecosystems that transform Dubai brands into global market leaders through strategy and imagination.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-4">
                            <button className="bg-[#082236] text-white px-8 py-4 rounded-full font-bold transition-all hover:bg-[#2290ab] hover:shadow-lg hover:shadow-cyan-100 active:scale-95 cursor-pointer">
                                Discuss Your Project
                            </button>
                            <button className="border-2 border-[#082236] text-[#082236] px-8 py-4 rounded-full font-bold transition-all hover:bg-slate-50 cursor-pointer">
                                Our Services
                            </button>
                        </div>
                    </div>

                    {/* RIGHT CONTENT: THE "LAYERED ISOMETRIC" STACK */}
                    <div className="lg:col-span-5 relative">
                        <div className="relative z-10 animate-float">
                            {/* Main Phone/Base Layer */}
                            <div className="relative rounded-[3rem] shadow-2xl border-[8px] border-white overflow-hidden transform rotate-[-6deg] hover:rotate-0 transition-transform duration-700">
                                <Image
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
                                    alt="Analytics Dashboard"
                                    width={600}
                                    height={800}
                                    className="object-cover h-[500px]"
                                />
                            </div>

                            {/* Floating Card 1: SEO */}
                            <div className="absolute -top-10 -right-10 z-20 w-48 p-4 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/50 animate-bounce-slow">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#2290ab]/10 flex items-center justify-center text-[#2290ab]">
                                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Growth</span>
                                </div>
                                <div className="text-xl font-medium text-[#082236]">+184%</div>
                            </div>

                            {/* Floating Card 2: Strategy */}
                            <div className="absolute -bottom-10 -left-10 z-20 w-56 p-6 bg-[#082236] rounded-[2rem] shadow-2xl animate-float-delayed">
                                <div className="space-y-3">
                                    <div className="h-2 w-2/3 bg-white/20 rounded-full" />
                                    <div className="h-2 w-full bg-white/10 rounded-full" />
                                    <div className="flex justify-between items-center pt-2">
                                        <div className="text-[10px] font-bold text-[#2290ab] uppercase">Strategy</div>
                                        <div className="w-6 h-6 rounded-full bg-[#2290ab]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}