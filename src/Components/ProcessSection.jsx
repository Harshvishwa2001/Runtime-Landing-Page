    import React from 'react';

    const ProcessStep = ({ number, title, description, isLast }) => (
        <div className="relative flex flex-col items-center group w-full lg:w-1/4">
            {/* Connection Line (Hidden on Mobile) */}
            {!isLast && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-[2px] bg-gradient-to-r from-[#2290ab] to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-700" />
            )}

            {/* The Number Circle - Inspired by the glowing tech in your image */}
            <div className="relative z-10 w-24 h-24 rounded-full bg-[#0a0a0a] border border-white/10 flex items-center justify-center transition-all duration-500 group-hover:border-[#2290ab] group-hover:shadow-[0_0_30px_rgba(34,144,171,0.4)]">
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 group-hover:to-[#2290ab]">
                    {number}
                </span>
                
                {/* Spinning Orbit Ring */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#2290ab]/0 group-hover:border-[#2290ab]/40 animate-[spin_8s_linear_infinite]" />
            </div>

            {/* Content Box */}
            <div className="mt-8 text-center px-4 space-y-3">
                <h3 className="text-xl font-bold text-white uppercase tracking-tighter group-hover:text-[#2290ab] transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                    {description}
                </p>
            </div>

            {/* Bottom Glow Element */}
            <div className="mt-6 w-12 h-1 bg-[#2290ab]/20 rounded-full group-hover:w-24 group-hover:bg-[#2290ab] transition-all duration-500" />
        </div>
    );

    export default function ProcessSection() {
        const steps = [
            {
                number: "01",
                title: "Discovery",
                description: "Deep diving into your brand goals and analyzing the UAE market landscape."
            },
            {
                number: "02",
                title: "Strategy",
                description: "Crafting a data-driven roadmap tailored to maximize your ROI."
            },
            {
                number: "03",
                title: "Execution",
                description: "Deploying high-performance campaigns with precision and creativity."
            },
            {
                number: "04",
                title: "Optimization",
                description: "Continuous monitoring and scaling to ensure long-term growth."
            }
        ];

        return (
            <section className="relative w-full py-32 px-6 bg-[#010101] overflow-hidden font-raleway">
                
                {/* Background Texture - Inspired by the Grainy UI */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                
                {/* Large Soft Glow */}
                <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] bg-[#2290ab]/10 blur-[120px] rounded-full -z-10" />

                <div className="max-w-7xl mx-auto relative z-10">
                    
                    {/* Section Header */}
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                            How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2290ab] to-white">Scale</span> Brands
                        </h2>
                        <div className="h-1 w-20 bg-[#2290ab] mx-auto mt-6" />
                    </div>

                    {/* Steps Container */}
                    <div className="flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-4">
                        {steps.map((step, index) => (
                            <ProcessStep 
                                key={index} 
                                {...step} 
                                isLast={index === steps.length - 1} 
                            />
                        ))}
                    </div>

                    {/* Call to Action - The "Building Digital Solutions" button style */}
                    <div className="mt-24 text-center">
                        <button className="group relative px-10 py-5 bg-white text-black rounded-full font-bold uppercase tracking-widest overflow-hidden transition-all duration-300 hover:pr-14 cursor-pointer">
                            <span className="relative z-10">Start Your Journey</span>
                            <div className="absolute inset-0 bg-[#2290ab] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <svg 
                                className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 stroke-white" 
                                width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="3"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </section>
        );
    }