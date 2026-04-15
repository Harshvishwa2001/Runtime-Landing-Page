import Image from 'next/image';
import React from 'react';

const BentoCard = ({ category, title, description, image, spanClass, isFeatured }) => (
    <div className={`${spanClass} group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-100 transition-all duration-700 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2`}>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        <div className={`flex flex-col h-full ${isFeatured ? 'lg:flex-row' : ''} cursor-pointer`}>
            <div className={`relative overflow-hidden ${isFeatured ? 'lg:w-1/2 h-64 lg:h-full' : 'h-56'}`}>
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 backdrop-blur-md bg-white/70 border border-white/20 rounded-full shadow-sm">
                    <span className="text-[#2290ab] text-[10px] font-black uppercase tracking-[0.2em]">{category}</span>
                </div>
            </div>

            <div className={`p-8 flex flex-col justify-center ${isFeatured ? 'lg:w-1/2' : ''} cursor-pointer`}>
                <h3 className={`${isFeatured ? 'text-3xl' : 'text-xl'} font-bold text-[#082236] leading-tight mb-4 group-hover:text-[#2290ab] transition-colors`}>
                    {title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                    {description}
                </p>
                
                <div className="flex items-center gap-2 text-[#082236] text-xs font-bold uppercase tracking-widest cursor-pointer">
                    <span className="group-hover:mr-2 transition-all cursor-pointer">Read Story</span>
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" className="stroke-[#2290ab] stroke-2">
                        <path d="M1 7H17M17 7L11 1M17 7L11 13" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
            </div>
        </div>
    </div>
);

export default function Blog() {
    return (
        <section className="py-32 bg-white font-raleway overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="relative text-center mb-24">
                    <div className="inline-block mb-4 px-6 py-2 rounded-full bg-slate-50 border border-slate-100 text-[#2290ab] text-[11px] font-bold uppercase tracking-[0.4em]">
                        The Knowledge Lab
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black text-[#082236] uppercase tracking-tighter leading-[0.9]">
                        Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2290ab] to-[#082236]">Insights</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Featured: AI Marketing */}
                    <BentoCard 
                        spanClass="lg:col-span-2"
                        isFeatured={true}
                        category="Performance"
                        title="The Future of AI-Driven Marketing Automation"
                        description="Discover how generative AI is transforming how we target, engage, and convert customers in the Middle Eastern market."
                        image="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop"
                    />

                    {/* SEO Strategy */}
                    <BentoCard 
                        spanClass="lg:col-span-1"
                        category="SEO Strategy"
                        title="Dominating Search in 2026"
                        description="Master the new hyper-local search algorithms for the Dubai market."
                        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop"
                    />

                    {/* UX Design */}
                    <BentoCard 
                        spanClass="lg:col-span-1"
                        category="UX Design"
                        title="The ROI of Breathtaking UI"
                        description="How premium visual design directly impacts your bottom line."
                        image="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop"
                    />

                    {/* Social Growth */}
                    <BentoCard 
                        spanClass="lg:col-span-2"
                        isFeatured={true}
                        category="Social Growth"
                        title="Cracking the Viral Code on TikTok"
                        description="A deep dive into community-led growth and creative storytelling for UAE brands looking to scale fast."
                        image="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop"
                    />
                </div>
            </div>
        </section>
    );
}