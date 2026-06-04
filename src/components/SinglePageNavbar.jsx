import React, { useState, useEffect } from 'react';

const NAV_LINKS = [
    { label: 'Home', href: '#home' },
    { 
        label: 'Events', 
        href: '#events',
        dropdown: [
            { 
                label: 'Tech Meetups', 
                href: '#tech-meetups',
                subDropdown: [
                    { label: 'React Conference', href: '#react-conf' },
                    { label: 'Tailwind UI Workshop', href: '#tailwind-workshop' }
                ]
            },
            { label: 'Webinars', href: '#webinars' }
        ]
    },
    { label: 'About', href: '#about' },
    { label: 'Calendar', href: '#calendar' },
    { label: 'Contact', href: '#footer' },
];

export const SinglePageNavbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
    const [openMobileSubDropdown, setOpenMobileSubDropdown] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
        };

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            const allLinks = NAV_LINKS.reduce((acc, curr) => {
                acc.push(curr.href.substring(1));
                if (curr.dropdown) {
                    curr.dropdown.forEach(drop => {
                        acc.push(drop.href.substring(1));
                        if (drop.subDropdown) {
                            drop.subDropdown.forEach(sub => acc.push(sub.href.substring(1)));
                        }
                    });
                }
                return acc;
            }, []);

            let current = '';
            for (const section of allLinks) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150 && rect.bottom >= 100) {
                        current = section;
                        break;
                    }
                }
            }
            if (current) setActiveSection(current);
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleLinkClick = (e, href) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const element = document.getElementById(targetId);

        if (element) {
            const navbarHeight = 64;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }

        setActiveSection(targetId);
        setIsMobileMenuOpen(false);
    };

    const toggleMobileDropdown = (label) => {
        setOpenMobileDropdown(openMobileDropdown === label ? null : label);
        setOpenMobileSubDropdown(null);
    };

    const toggleMobileSubDropdown = (label, e) => {
        e.stopPropagation();
        setOpenMobileSubDropdown(openMobileSubDropdown === label ? null : label);
    };

    return (
        <header 
            className={`fixed left-0 right-0 z-50 mx-auto transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] ${
                isScrolled
                    ? 'top-4 w-[95%] max-w-7xl translate-y-0 rounded-2xl border border-secondary/20 bg-white/90 px-2 shadow-2xl backdrop-blur-md'
                    : 'top-0 w-full translate-y-0 border-b border-transparent bg-white/50 py-2 backdrop-blur-sm'
            }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    
                    <div className="flex-shrink-0">
                        <a
                            href="#home"
                            onClick={(e) => handleLinkClick(e, '#home')}
                            className="flex items-center gap-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                            aria-label="Bhavesh Baraiya Portfolio Home"
                        >
                            <img
                                src="https://bhavesh-baraiya-dev.vercel.app/images/logo.png"
                                alt="Bhavesh Baraiya Logo"
                                width="40"
                                height="40"
                                className="h-10 w-10 object-contain"
                                fetchPriority="high"
                                decoding="async"
                            />
                        </a>
                    </div>

                    <nav className="hidden flex-1 justify-center md:flex" aria-label="Desktop Navigation">
                        <div className="flex items-baseline space-x-1 lg:space-x-4">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeSection === link.href.substring(1) || 
                                    (link.dropdown && link.dropdown.some(drop => activeSection === drop.href.substring(1) || 
                                    (drop.subDropdown && drop.subDropdown.some(sub => activeSection === sub.href.substring(1)))));
                                
                                return (
                                    <div key={link.href} className="group relative">
                                        <a
                                            href={link.href}
                                            onClick={(e) => handleLinkClick(e, link.href)}
                                            className={`relative block px-3 py-2 text-sm font-medium transition-colors md:hover:text-primary ${
                                                isActive ? 'text-primary' : 'text-secondary'
                                            }`}
                                            aria-current={isActive ? 'page' : undefined}
                                        >
                                            {link.label}
                                            <span 
                                                className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-primary transition-transform duration-300 ease-out md:group-hover:scale-x-100 ${
                                                    isActive ? 'scale-x-100' : 'scale-x-0'
                                                }`}
                                            />
                                        </a>

                                        {link.dropdown && (
                                            <div className="absolute left-0 top-full hidden w-56 pt-2 group-hover:block">
                                                <div className="overflow-hidden rounded-md border border-secondary/20 bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                                                    {link.dropdown.map((dropLink) => (
                                                        <div key={dropLink.href} className="group/sub relative">
                                                            <a
                                                                href={dropLink.href}
                                                                onClick={(e) => handleLinkClick(e, dropLink.href)}
                                                                className="flex items-center justify-between px-4 py-3 text-sm text-tertiary transition-colors hover:bg-quaternary hover:text-primary"
                                                            >
                                                                <span>{dropLink.label}</span>
                                                                {dropLink.subDropdown && (
                                                                    <svg className="h-4 w-4 text-secondary group-hover/sub:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                                    </svg>
                                                                )}
                                                            </a>
                                                            
                                                            {dropLink.subDropdown && (
                                                                <div className="absolute left-full top-0 hidden w-56 pl-2 group-hover/sub:block">
                                                                    <div className="overflow-hidden rounded-md border border-secondary/20 bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                                                                        {dropLink.subDropdown.map((subLink) => (
                                                                            <a
                                                                                key={subLink.href}
                                                                                href={subLink.href}
                                                                                onClick={(e) => handleLinkClick(e, subLink.href)}
                                                                                className="block px-4 py-3 text-sm text-secondary transition-colors hover:bg-quaternary hover:text-primary"
                                                                            >
                                                                                {subLink.label}
                                                                            </a>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </nav>

                    <div className="flex items-center gap-4">
                        <a 
                            href="#register" 
                            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 md:block"
                        >
                            Register
                        </a>
                        
                        <div className="flex md:hidden">
                            <button
                                type="button"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                                aria-controls="mobile-menu"
                                aria-expanded={isMobileMenuOpen}
                                aria-label="Toggle navigation"
                            >
                                <div className={`hamburger bg-white ${isMobileMenuOpen ? 'open' : ''}`}>
                                    <div className="bar"></div>
                                </div>
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            <div
                className={`grid transition-all duration-300 ease-in-out md:hidden ${
                    isMobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
                id="mobile-menu"
            >
                <div className="overflow-hidden">
                    <div className="space-y-1 border-b border-secondary/20 bg-white px-2 pb-3 pt-2 shadow-lg sm:px-3">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.href.substring(1);
                            
                            return (
                                <div key={link.href}>
                                    <div className="flex items-center justify-between">
                                        <a
                                            href={link.href}
                                            onClick={(e) => {
                                                if (!link.dropdown) handleLinkClick(e, link.href);
                                            }}
                                            className={`relative block flex-1 px-3 py-2 text-base font-medium transition-colors ${
                                                isActive ? 'text-primary' : 'text-secondary'
                                            }`}
                                        >
                                            {link.label}
                                            <span 
                                                className={`absolute bottom-0 left-3 h-[2px] origin-left bg-primary transition-transform duration-300 ease-out ${
                                                    isActive ? 'w-12 scale-x-100' : 'w-0 scale-x-0'
                                                }`}
                                            />
                                        </a>
                                        {link.dropdown && (
                                            <button 
                                                onClick={() => toggleMobileDropdown(link.label)}
                                                className="p-2 text-secondary focus:outline-none"
                                            >
                                                <svg 
                                                    className={`h-5 w-5 transform transition-transform duration-300 ${openMobileDropdown === link.label ? 'rotate-180' : ''}`} 
                                                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>
                                    
                                    {link.dropdown && (
                                        <div
                                            className={`grid transition-all duration-300 ease-in-out ${
                                                openMobileDropdown === link.label ? 'mt-1 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                                            }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="ml-4 space-y-1 border-l-2 border-primary/20 pl-2">
                                                    {link.dropdown.map((dropLink) => (
                                                        <div key={dropLink.href}>
                                                            <div className="flex items-center justify-between">
                                                                <a
                                                                    href={dropLink.href}
                                                                    onClick={(e) => {
                                                                        if (!dropLink.subDropdown) handleLinkClick(e, dropLink.href);
                                                                    }}
                                                                    className="block flex-1 px-3 py-2 text-sm font-medium text-secondary transition-colors hover:text-primary"
                                                                >
                                                                    {dropLink.label}
                                                                </a>
                                                                {dropLink.subDropdown && (
                                                                    <button 
                                                                        onClick={(e) => toggleMobileSubDropdown(dropLink.label, e)}
                                                                        className="p-2 text-secondary focus:outline-none"
                                                                    >
                                                                        <svg 
                                                                            className={`h-4 w-4 transform transition-transform duration-300 ${openMobileSubDropdown === dropLink.label ? 'rotate-180' : ''}`} 
                                                                            fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                                                        >
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                                        </svg>
                                                                    </button>
                                                                )}
                                                            </div>
                                                            
                                                            {dropLink.subDropdown && (
                                                                <div
                                                                    className={`grid transition-all duration-300 ease-in-out ${
                                                                        openMobileSubDropdown === dropLink.label ? 'mt-1 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                                                                    }`}
                                                                >
                                                                    <div className="overflow-hidden">
                                                                        <div className="ml-4 space-y-1 border-l-2 border-primary/10 pl-2">
                                                                            {dropLink.subDropdown.map((subLink) => (
                                                                                <a
                                                                                    key={subLink.href}
                                                                                    href={subLink.href}
                                                                                    onClick={(e) => handleLinkClick(e, subLink.href)}
                                                                                    className="block px-3 py-2 text-sm font-medium text-secondary transition-colors hover:text-primary"
                                                                                >
                                                                                    {subLink.label}
                                                                                </a>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        <div className="pt-4 pb-2">
                            <a 
                                href="#register" 
                                className="block w-full rounded-md bg-primary px-4 py-3 text-center text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary/90"
                            >
                                Register
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};