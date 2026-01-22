import React from "react";

const CallToAction = ({ scrollToUpload }) => {
    return (
        <section className="bg-[#1A1A1A] text-white py-24 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                {/* Left Text */}
                <div className="text-left">
                    <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                        From your Feed <br />
                        <span className="text-gray-400">to your Feet</span>
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md">
                        Don't just dream about the places you see online. Our AI analyzes video content to deliver precise location data, culinary hotspots, and hidden gems in seconds.
                    </p>
                    <button
                        onClick={scrollToUpload}
                        className="px-8 py-3 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all text-xs font-bold uppercase tracking-widest rounded-sm"
                    >
                        Plan My Trip
                    </button>
                </div>

                {/* Right Content */}
                <div className="grid grid-cols-2 gap-8 opacity-70">
                    <div className="flex items-center justify-center p-8 border border-white/10 hover:border-white/30 transition-colors">
                        <span className="font-serif italic text-2xl">Google Maps</span>
                    </div>
                    <div className="flex items-center justify-center p-8 border border-white/10 hover:border-white/30 transition-colors">
                        <span className="font-serif italic text-2xl">TripAdvisor</span>
                    </div>
                    <div className="flex items-center justify-center p-8 border border-white/10 hover:border-white/30 transition-colors">
                        <span className="font-serif italic text-2xl">OpenAI</span>
                    </div>
                    <div className="flex items-center justify-center p-8 border border-white/10 hover:border-white/30 transition-colors">
                        <span className="font-serif italic text-2xl">Reel2Route</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
