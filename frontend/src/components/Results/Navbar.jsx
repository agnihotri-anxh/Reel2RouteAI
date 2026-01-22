import React from "react";
import { RiArrowLeftLine } from "@remixicon/react";

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 py-6 px-6 shadow-sm">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <a href="/" className="flex items-center gap-2 group">
                    <RiArrowLeftLine className="text-gray-400 group-hover:text-black transition-colors" size={20} />
                    <span className="text-xs font-bold tracking-widest uppercase text-gray-500 group-hover:text-black transition-colors">Back to Home</span>
                </a>

                <div className="text-xl font-serif font-bold tracking-tight">
                    REEL2ROUTE
                </div>

                <div className="w-8"></div> {/* Spacer for centering logo roughly */}
            </div>
        </nav>
    );
};

export default Navbar;
