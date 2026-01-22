import React from "react";
import {
    RiPlaneLine,
    RiMapPinLine,
    RiSearchLine,
    RiUploadCloud2Line,
} from "@remixicon/react";

const FeaturesGrid = () => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mt-24">
            <div className="flex flex-col items-center group">
                <div className="mb-6 p-4 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-colors">
                    <RiUploadCloud2Line size={32} className="text-gray-700" />
                </div>
                <h3 className="uppercase text-xs font-bold tracking-widest mb-2">Paste URL</h3>
                <div className="w-8 h-[1px] bg-gray-300 mt-2"></div>
            </div>
            <div className="flex flex-col items-center group">
                <div className="mb-6 p-4 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-colors">
                    <RiSearchLine size={32} className="text-gray-700" />
                </div>
                <h3 className="uppercase text-xs font-bold tracking-widest mb-2">Get Locations</h3>
                <div className="w-8 h-[1px] bg-gray-300 mt-2"></div>
            </div>
            <div className="flex flex-col items-center group">
                <div className="mb-6 p-4 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-colors">
                    <RiMapPinLine size={32} className="text-gray-700" />
                </div>
                <h3 className="uppercase text-xs font-bold tracking-widest mb-2">Explore Nearby</h3>
                <div className="w-8 h-[1px] bg-gray-300 mt-2"></div>
            </div>
            <div className="flex flex-col items-center group">
                <div className="mb-6 p-4 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-colors">
                    <RiPlaneLine size={32} className="text-gray-700" />
                </div>
                <h3 className="uppercase text-xs font-bold tracking-widest mb-2">Plan Journey</h3>
                <div className="w-8 h-[1px] bg-gray-300 mt-2"></div>
            </div>
        </div>
    );
};

export default FeaturesGrid;
