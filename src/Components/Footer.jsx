import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaFacebookSquare, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa6';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const socialLinks = [
        { name: 'Facebook', href: 'https://www.facebook.com/RuntimeSolutions/', icon: <FaFacebookSquare /> },
        { name: 'LinkedIn', href: 'https://www.linkedin.com/company/runtime-solutions/', icon: <FaLinkedin /> },
        { name: 'YouTube', href: 'https://www.youtube.com/@runtimesolutionz', icon: <FaYoutube /> },
        {
            name: 'Instagram', href: 'https://www.instagram.com/runtime_solutions/', icon: <FaInstagram />
        },
    ];

    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 pt-16 pb-8 sm:px-6 lg:px-8">

                {/* TOP SECTION: GRID */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">

                    {/* COLUMN 1: BRANDING */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex flex-col gap-4">
                            <Image
                                src="/Image/runtime-logo.png"
                                alt="Runtime Logo"
                                width={200}
                                height={100}
                                className="object-contain"
                            />
                            <p className="mt-4 text-sm leading-relaxed">
                                Building digital experiences that drive growth. Expert solutions in software development and digital strategy.
                            </p>
                            <div className="flex items-center gap-3">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 hover:border-[#2290ab] transition-all duration-300 shadow-lg hover:-translate-y-1"
                                        aria-label={social.name}
                                    >
                                        <div className="absolute inset-0 bg-[#2290ab]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
                                        <span className="relative text-white opacity-70 group-hover:opacity-100 group-hover:text-[#2290ab] text-lg transition-all">
                                            {social.icon}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* COLUMN 2: QUICK LINKS */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Company</h3>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="/about" className="hover:text-[#2290ab] transition-colors">About Us</Link></li>
                            <li><Link href="/our-projects" className="hover:text-[#2290ab] transition-colors">Our Projects</Link></li>
                            <li><Link href="/blog" className="hover:text-[#2290ab] transition-colors">Blog</Link></li>
                            <li><Link href="/careers" className="hover:text-[#2290ab] transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* COLUMN 3: SERVICES */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Our Services</h3>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="/services/web" className="hover:text-[#2290ab] transition-colors">Digital Marketing</Link></li>
                            <li><Link href="/services/mobile" className="hover:text-[#2290ab] transition-colors">Social Media Marketings</Link></li>
                            <li><Link href="/services/cloud" className="hover:text-[#2290ab] transition-colors">Performance Marketing</Link></li>
                            <li><Link href="/services/consulting" className="hover:text-[#2290ab] transition-colors">Web Development</Link></li>
                            <li><Link href="/services/consulting" className="hover:text-[#2290ab] transition-colors">Search Engine Optimization</Link></li>
                            <li><Link href="/services/consulting" className="hover:text-[#2290ab] transition-colors">Mobile App Development</Link></li>
                        </ul>
                    </div>

                    {/* COLUMN 4: NEWSLETTER / CONTACT */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Stay Updated</h3>
                        <p className="text-sm mb-4">Subscribe to our newsletter for the latest tech insights.</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2290ab]/50 transition-all text-white"
                            />
                            <button className="bg-[#2290ab] hover:bg-[#1b6f84] hover:shadow-[0_0_15px_rgba(37,99,235,0.3)] text-white font-bold py-2.5 rounded-xl text-sm transition-all active:scale-95 cursor-pointer ">
                                Subscribe Now
                            </button>
                        </form>
                    </div>
                </div>

                {/* BOTTOM SECTION: COPYRIGHT & LEGAL */}
                <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© {currentYear} Runtime. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white">Terms of Service</Link>
                        <Link href="/cookies" className="hover:text-white">Cookie Settings</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}