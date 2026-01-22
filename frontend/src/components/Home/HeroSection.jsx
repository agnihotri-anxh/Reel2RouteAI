import React from "react";
import { RiArrowDownLine } from "@remixicon/react";

const HeroSection = ({ scrollToUpload }) => {
    return (
        <header className="relative w-full h-[85vh] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2000&auto=format&fit=crop"
                    alt="Mountains"
                    className="w-full h-full object-cover"
                />
                {/* Overlay to darken slightly for text contrast - Gradient from top */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/10" />
            </div>

            {/* Hero Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4 text-center">
                <div className="mb-6 flex items-center gap-4 text-xs md:text-sm tracking-[0.3em] uppercase opacity-90 font-medium">
                    <span className="w-8 h-[1px] bg-white/70"></span>
                    <span>We Are</span>
                    <span className="w-8 h-[1px] bg-white/70"></span>
                </div>

                <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tight mb-4 drop-shadow-sm">
                    REEL2ROUTE
                </h1>

                <div className="mt-6 flex items-center gap-4 text-xs md:text-sm tracking-[0.2em] uppercase opacity-90 font-medium">
                    <span>Upload</span>
                    <span className="text-white/50 px-2">★</span>
                    <span>Analyze</span>
                    <span className="text-white/50 px-2">★</span>
                    <span>Travel</span>
                </div>

                <div className="absolute bottom-12 animate-bounce cursor-pointer" onClick={scrollToUpload}>
                    <RiArrowDownLine className="text-white/80" size={32} />
                </div>
            </div>
        </header>
    );
};

export default HeroSection;
