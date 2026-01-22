import React from "react";
import FeaturesGrid from "./FeaturesGrid";

const IntroSection = () => {
    return (
        <section id="services" className="py-24 md:py-32 px-6 text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif text-[#2D2420] mb-8">
                Turn Reels into Real Itineraries
            </h2>

            <div className="w-16 h-[2px] bg-gray-200 mx-auto mb-8"></div>

            <p className="text-lg text-gray-500 leading-relaxed font-light max-w-2xl mx-auto">
                See a destination you love? Simply paste the URL. We identify the location, find the best nearby restaurants and attractions, and create a custom travel plan for you.
            </p>

            {/* Icons Grid */}
            <FeaturesGrid />
        </section>
    );
};

export default IntroSection;
