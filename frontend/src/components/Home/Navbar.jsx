import React from "react";

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 py-6 px-6 shadow-sm">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
                {/* Desktop Center Links */}
                <div className="hidden md:flex items-center gap-12 text-xs font-semibold tracking-widest text-gray-500 uppercase">
                    <a href="#" className="hover:text-black transition-colors">Home</a>
                    <a href="#how-it-works" className="hover:text-black transition-colors">How it Works</a>
                    <a href="#features" className="hover:text-black transition-colors">Features</a>
                </div>

                {/* Logo Box (Centered on Mobile/Desktop) */}
                <div className="w-12 h-12 border border-black flex items-center justify-center text-xl font-serif font-bold">
                    R
                </div>

                {/* Desktop Right Links */}
                <div className="hidden md:flex items-center gap-12 text-xs font-semibold tracking-widest text-gray-500 uppercase">
                    <a href="#about" className="hover:text-black transition-colors">About</a>
                    <a href="#contact" className="hover:text-black transition-colors">Contact</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
