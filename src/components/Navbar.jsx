import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const NAV_LINKS = [
    { label: 'Home', path: '/' },
    { 
        label: 'Events', 
        path: '/events',
        dropdown: [
            { 
                label: 'Tech Meetups', 
                path: '/events/tech-meetups',
                subDropdown: [
                    { label: 'React Conference', path: '/events/tech-meetups/react-conf' },
                    { label: 'Tailwind UI Workshop', path: '/events/tech-meetups/tailwind-workshop' }
                ]
            },
            { label: 'Webinars', path: '/events/webinars' }
        ]
    },
    { label: 'About', path: '/about' },
    { label: 'Calendar', path: '/calendar' },
    { label: 'Contact', path: '/contact' },
];

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
    const [openMobileSubDropdown, setOpenMobileSubDropdown] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
        };

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);
        
        handleScroll();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleMobileDropdown = (label) => {
        setOpenMobileDropdown(openMobileDropdown === label ? null : label);
        setOpenMobileSubDropdown(null);
    };

    const toggleMobileSubDropdown = (label, e) => {
        e.preventDefault(); 
        setOpenMobileSubDropdown(openMobileSubDropdown === label ? null : label);
    };

    const handleNavClick = () => {
        setIsMobileMenuOpen(false);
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
                        <Link
                            to="/"
                            onClick={handleNavClick}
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
                        </Link>
                    </div>

                    <nav className="hidden flex-1 justify-center md:flex" aria-label="Desktop Navigation">
                        <div className="flex items-baseline space-x-1 lg:space-x-4">
                            {NAV_LINKS.map((link) => {
                                const isParentActive = location.pathname === link.path || 
                                    (link.dropdown && link.dropdown.some(drop => location.pathname === drop.path || 
                                    (drop.subDropdown && drop.subDropdown.some(sub => location.pathname === sub.path))));
                                
                                return (
                                    <div key={link.path} className="group relative">
                                        <NavLink
                                            to={link.path}
                                            className={`relative block px-3 py-2 text-sm font-medium transition-colors md:hover:text-primary ${
                                                isParentActive ? 'text-primary' : 'text-secondary'
                                            }`}
                                        >
                                            {link.label}
                                            <span 
                                                className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-primary transition-transform duration-300 ease-out md:group-hover:scale-x-100 ${
                                                    isParentActive ? 'scale-x-100' : 'scale-x-0'
                                                }`}
                                            />
                                        </NavLink>

                                        {link.dropdown && (
                                            <div className="absolute left-0 top-full hidden w-56 pt-2 group-hover:block">
                                                <div className="overflow-hidden rounded-md border border-secondary/20 bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                                                    {link.dropdown.map((dropLink) => (
                                                        <div key={dropLink.path} className="group/sub relative">
                                                            <NavLink
                                                                to={dropLink.path}
                                                                className={({ isActive }) => `flex items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-quaternary hover:text-primary ${
                                                                    isActive ? 'text-primary font-semibold' : 'text-tertiary'
                                                                }`}
                                                            >
                                                                <span>{dropLink.label}</span>
                                                                {dropLink.subDropdown && (
                                                                    <svg className="h-4 w-4 text-secondary group-hover/sub:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                                    </svg>
                                                                )}
                                                            </NavLink>

                                                            {dropLink.subDropdown && (
                                                                <div className="absolute left-full top-0 hidden w-56 pl-2 group-hover/sub:block">
                                                                    <div className="overflow-hidden rounded-md border border-secondary/20 bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                                                                        {dropLink.subDropdown.map((subLink) => (
                                                                            <NavLink
                                                                                key={subLink.path}
                                                                                to={subLink.path}
                                                                                className={({ isActive }) => `block px-4 py-3 text-sm transition-colors hover:bg-quaternary hover:text-primary ${
                                                                                    isActive ? 'text-primary font-semibold' : 'text-secondary'
                                                                                }`}
                                                                            >
                                                                                {subLink.label}
                                                                            </NavLink>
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
                        <Link 
                            to="/register" 
                            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 md:block"
                        >
                            Register
                        </Link>
                        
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
                            const isParentActive = location.pathname === link.path || 
                                (link.dropdown && link.dropdown.some(drop => location.pathname === drop.path || 
                                (drop.subDropdown && drop.subDropdown.some(sub => location.pathname === sub.path))));

                            return (
                                <div key={link.path}>
                                    <div className="flex items-center justify-between">
                                        <NavLink
                                            to={link.path}
                                            onClick={handleNavClick}
                                            className={`relative block flex-1 px-3 py-2 text-base font-medium transition-colors ${
                                                isParentActive ? 'text-primary' : 'text-secondary'
                                            }`}
                                        >
                                            {link.label}
                                            <span 
                                                className={`absolute bottom-0 left-3 h-[2px] origin-left bg-primary transition-transform duration-300 ease-out ${
                                                    isParentActive ? 'w-12 scale-x-100' : 'w-0 scale-x-0'
                                                }`}
                                            />
                                        </NavLink>
                                        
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
                                                        <div key={dropLink.path}>
                                                            <div className="flex items-center justify-between">
                                                                <NavLink
                                                                    to={dropLink.path}
                                                                    onClick={handleNavClick}
                                                                    className={({ isActive }) => `block flex-1 px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                                                                        isActive ? 'text-primary' : 'text-secondary'
                                                                    }`}
                                                                >
                                                                    {dropLink.label}
                                                                </NavLink>
                                                                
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
                                                                                <NavLink
                                                                                    key={subLink.path}
                                                                                    to={subLink.path}
                                                                                    onClick={handleNavClick}
                                                                                    className={({ isActive }) => `block px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                                                                                        isActive ? 'text-primary' : 'text-secondary'
                                                                                    }`}
                                                                                >
                                                                                    {subLink.label}
                                                                                </NavLink>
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
                            <Link 
                                to="/register" 
                                onClick={handleNavClick}
                                className="block w-full rounded-md bg-primary px-4 py-3 text-center text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary/90"
                            >
                                Register
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};