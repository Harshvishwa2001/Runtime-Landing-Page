"use client" // Required for useState and useEffect

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaChevronDown } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const router = useRouter();
    const services = [
        "Digital Marketing",
        "Social Media Marketing",
        "Performance Marketing",
        "Web Development",
        "Search Engine Optimization",
        "Mobile App Development"
    ];

    useEffect(() => {
        const handleScroll = () => {
            // If scrolled more than 20px, set isScrolled to true
            setIsScrolled(window.scrollY > 20)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
                ? "bg-slate-900/90 backdrop-blur-md border-b border-slate-800 py-3"
                : "bg-transparent border-b border-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">

                    {/* LOGO SECTION */}
                    <div className="flex items-center gap-4 cursor-pointer" onClick={()=> router.push('/')}>
                        <Image
                            src="/Image/runtime-logo.png"
                            alt="Runtime Logo"
                            width={120}
                            height={40}
                            className="object-contain "
                        />
                        <div className={`h-8 w-px transition-colors ${isScrolled ? 'bg-white' : 'bg-slate-700'}`} />
                        <Image
                            src="/Image/Google-Partner.jpg"
                            alt="Google Partner"
                            width={140}
                            height={40}
                            className="object-contain"
                        />
                    </div>

                    {/* NAVIGATION LINKS */}
                    <nav className="hidden md:flex items-center gap-8">
                        {/* SERVICES DROPDOWN */}
                        <div className="relative group py-1">
                            <button className={`flex items-center gap-1 text-sm font-medium text-slate-400 group-hover:text-[#2290ab] transition-colors ${isScrolled ? 'text-white' : 'text-slate-900'} cursor-pointer`}>
                                Our Services
                                <FaChevronDown className="text-[10px] group-hover:rotate-180 transition-transform duration-300" />
                            </button>

                            {/* Dropdown Menu */}
                            <div className="absolute top-full left-0 mt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-[60]">
                                <div className="bg-white rounded-xl shadow-2xl p-2 backdrop-blur-xl">
                                    {services.map((service) => (
                                        <Link
                                            key={service}
                                            href={`/services/${service.toLowerCase().replace(/\s+/g, '-')}`}
                                            className="block px-4 py-2.5 text-sm text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all"
                                        >
                                            {service}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                            {/* Animated Bottom Line for 'Our Services' */}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#2290ab] transition-all duration-300 group-hover:w-full" />
                        </div>

                        {/* OTHER LINKS */}
                        {['Our Projects', 'Blog', 'Contact Us'].map((item) => (
                            <Link
                                key={item}
                                href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                                className={`relative text-sm font-medium text-slate-400 hover:text-[#2290ab] transition-colors group py-1 ${isScrolled ? 'text-white' : 'text-slate-900'}`}
                            >
                                {item}
                                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#2290ab] transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </nav>

                    {/* ACTION BUTTON */}
                    <div>
                        <button className="bg-[#2290ab] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#1e7b92] transition-all cursor-pointer">
                            Get Started
                        </button>
                    </div>

                </div>
            </div>
        </header>
    )
}