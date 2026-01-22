import React from "react";
import { RiMapPinLine, RiHeartLine, RiShareLine } from "@remixicon/react";
import ResultsVideoPlayer from "./ResultsVideoPlayer";

const ExplorationSection = ({ videoUrl, mounted }) => {
    return (
        <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="w-full aspect-video bg-black rounded-sm overflow-hidden mb-8 relative group shadow-2xl shadow-gray-200">
                <ResultsVideoPlayer videoUrl={videoUrl} mounted={mounted} />
            </div>

            <div className="space-y-6 px-2">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-6">
                    <div>
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <RiMapPinLine size={16} />
                            <span className="text-xs font-bold uppercase tracking-widest">Srinagar, Jammu and Kashmir</span>
                        </div>
                        <h2 className="text-4xl font-serif text-[#111]">Dal Lake Promenade</h2>
                    </div>
                    <div className="flex gap-3">
                        <button className="p-3 border border-gray-200 rounded-full hover:bg-black hover:text-white hover:border-black transition-all"><RiHeartLine size={20} /></button>
                        <button className="p-3 border border-gray-200 rounded-full hover:bg-black hover:text-white hover:border-black transition-all"><RiShareLine size={20} /></button>
                    </div>
                </div>

                <p className="text-gray-500 leading-relaxed text-lg font-light max-w-2xl">
                    A beautiful promenade along the famous Dal Lake, perfect for evening walks and shikara rides.
                    Known for its vibrant houseboats and floating markets.
                </p>
                <a href="#" className="inline-block text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-600 transition-colors">View on Google Maps</a>
            </div>
        </div>
    );
};

export default ExplorationSection;
