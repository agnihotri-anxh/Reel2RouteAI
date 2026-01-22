import React from "react";
import { RiMapPinLine } from "@remixicon/react";

const LocationsSidebar = () => {
    return (
        <div className="lg:col-span-5 flex flex-col gap-8 order-2 lg:order-1">
            <h2 className="text-xl font-serif italic text-gray-800 border-b border-gray-100 pb-4">
                Identified Locations
            </h2>

            {/* List of "Images" / Locations */}
            <div className="flex flex-col gap-2">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="group p-4 rounded-xl border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all cursor-pointer flex gap-5 items-center">
                        <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                            <img src={`https://picsum.photos/200/200?random=${item}`} alt="Location" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                        </div>
                        <div className="flex flex-col">
                            <h3 className="font-serif text-lg text-gray-900 group-hover:text-black transition-colors">Hidden Lake Spot</h3>
                            <div className="flex items-center gap-1 text-xs font-medium text-gray-400 uppercase tracking-wider mt-1">
                                <RiMapPinLine size={12} />
                                <span>0.5 miles away</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LocationsSidebar;
