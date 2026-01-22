import React from "react";

const NearbyPlacesGrid = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
            {/* Card Items */}
            {[1, 2, 3, 4].map((item) => (
                <div key={item} className="group cursor-pointer">
                    <div className="aspect-[4/5] bg-gray-100 mb-4 overflow-hidden relative">
                        <img src={`https://picsum.photos/400/500?random=${item + 10}`} alt="Place" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0" />
                        <div className="absolute top-4 right-4 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                            1.2 KM
                        </div>
                    </div>
                    <h3 className="font-serif text-xl mb-1 group-hover:underline decoration-1 underline-offset-4">Mughal Gardens</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Historical Garden</p>
                </div>
            ))}
        </div>
    );
};

export default NearbyPlacesGrid;
