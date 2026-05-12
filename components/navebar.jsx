"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";

function Navebar() {
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const dropdownRef = useRef(null);
    const timeoutRef = useRef(null);

    const openDropdown = () => {
        clearTimeout(timeoutRef.current);
        setServicesOpen(true);
    };

    const closeDropdown = () => {
        timeoutRef.current = setTimeout(() => {
            setServicesOpen(false);
        }, 150);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setServicesOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    const closeMobile = () => {
        setMobileOpen(false);
        setMobileServicesOpen(false);
    };

    const serviceLinks = [
        { href: "/web-solutions", label: "Web Solutions" },
        { href: "/vending-machine", label: "Vending Machine Services" },
        { href: "/ai-services", label: "AI Services" },
        { href: "/company-branding", label: "Company Branding" },
        { href: "/ev-charging", label: "EV Charging Solutions" },
    ];

    return (
        <div ref={dropdownRef} className="sticky top-0 left-0 right-0 z-50">
            <nav
                id="main-navbar"
                className="flex items-center justify-between px-5 md:px-10 h-12 bg-white border-b-2 border-[#1a1f2e]"
            >
                {/* Logo + Brand Name */}
                <div className="flex items-center shrink-0">
                    <a href="/" aria-label="PixelWave Solutions Home" className="flex items-center gap-2.5 no-underline">
                        <Image
                            src="/logo.png"
                            alt="PixelWave Solutions logo"
                            width={32}
                            height={32}
                            priority
                            className="h-8 w-8"
                        />
                        <span className="flex items-baseline gap-1.5">
                            <span className="text-[#1a1f2e] text-[15px] font-bold tracking-wide">PixelWave</span>
                            <span className="text-[#5a5f6e] text-[13px] font-normal tracking-wide">Solutions</span>
                        </span>
                    </a>
                </div>

                {/* Desktop Navigation Links */}
                <ul className="hidden md:flex items-center gap-9 list-none">
                    <li
                        onMouseEnter={openDropdown}
                        onMouseLeave={closeDropdown}
                    >
                        <button
                            className={`bg-transparent border-none cursor-pointer text-sm transition-colors inline-flex items-center gap-1.5 ${servicesOpen ? "text-[#00AAFF] font-medium" : "text-[#2a2f3e] hover:text-black"
                                }`}
                        >
                            Services
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                            >
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </button>
                    </li>
                    <li><a href="#contact" className="text-[#2a2f3e] no-underline text-sm hover:text-black transition-colors">Contact</a></li>
                    <li><a href="/about" className="text-[#2a2f3e] no-underline text-sm hover:text-black transition-colors">About</a></li>
                </ul>

                {/* Desktop Get Started CTA */}
                <a
                    href="#get-started"
                    id="get-started-btn"
                    className="hidden md:inline-flex items-center justify-center px-[18px] py-1.5 border-[1.5px] border-[#1a1f2e] rounded text-[#1a1f2e] text-[13px] font-medium no-underline hover:bg-[#1a1f2e] hover:text-white transition-colors"
                >
                    Get Started
                </a>

                {/* Mobile Hamburger Button */}
                <button
                    className="md:hidden flex flex-col justify-center items-center w-8 h-8 bg-transparent border-none cursor-pointer gap-[5px] p-0"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    <span
                        className="block w-5 h-[2px] bg-[#1a1f2e] rounded-full transition-all duration-300"
                        style={{
                            transform: mobileOpen ? "translateY(7px) rotate(45deg)" : "none",
                        }}
                    />
                    <span
                        className="block w-5 h-[2px] bg-[#1a1f2e] rounded-full transition-all duration-300"
                        style={{
                            opacity: mobileOpen ? 0 : 1,
                        }}
                    />
                    <span
                        className="block w-5 h-[2px] bg-[#1a1f2e] rounded-full transition-all duration-300"
                        style={{
                            transform: mobileOpen ? "translateY(-7px) rotate(-45deg)" : "none",
                        }}
                    />
                </button>
            </nav>

            {/* Desktop Services Dropdown Panel */}
            <div
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
                className={`hidden md:block absolute left-0 right-0 bg-white border-b border-[#e0e4ea] shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-300 overflow-hidden ${servicesOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
            >
                <div className="max-w-[1200px] mx-auto px-10 py-10">
                    <p className="text-[12px] text-[#8a8f9e] uppercase tracking-widest mb-6">
                        PixelWave Services
                    </p>
                    <div className="flex flex-col gap-5">
                        {serviceLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setServicesOpen(false)}
                                className="text-[22px] font-semibold text-[#1a1f2e] no-underline hover:text-[#00AAFF] transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`md:hidden fixed inset-0 top-12 bg-white z-40 transition-all duration-300 overflow-y-auto ${mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
                    }`}
            >
                <div className="flex flex-col px-6 py-8">
                    {/* Services Accordion */}
                    <button
                        className="flex items-center justify-between w-full py-4 border-b border-[#eef1f6] bg-transparent text-left cursor-pointer"
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    >
                        <span className="text-[18px] font-semibold text-[#1a1f2e]">Services</span>
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#1a1f2e"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                        >
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </button>

                    {/* Services Sub-links */}
                    <div
                        className="overflow-hidden transition-all duration-300"
                        style={{
                            maxHeight: mobileServicesOpen ? "400px" : "0",
                        }}
                    >
                        <div className="flex flex-col gap-1 py-2 pl-4">
                            {serviceLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={closeMobile}
                                    className="text-[15px] text-[#4a4f5e] no-underline py-2.5 hover:text-[#00AAFF] transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Other Links */}
                    <a
                        href="#contact"
                        onClick={closeMobile}
                        className="text-[18px] font-semibold text-[#1a1f2e] no-underline py-4 border-b border-[#eef1f6]"
                    >
                        Contact
                    </a>
                    <a
                        href="/about"
                        onClick={closeMobile}
                        className="text-[18px] font-semibold text-[#1a1f2e] no-underline py-4 border-b border-[#eef1f6]"
                    >
                        About
                    </a>

                    {/* Mobile CTA */}
                    <a
                        href="#get-started"
                        onClick={closeMobile}
                        className="mt-6 inline-flex items-center justify-center px-6 py-3 bg-[#1a1f2e] text-white text-[15px] font-semibold no-underline rounded hover:bg-[#2a2f3e] transition-colors"
                    >
                        Get Started
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Navebar;