import React from "react";

const Footer = () => {
    return (
        <section className="py-24 px-6 text-center bg-white">
            <p className="font-serif text-xl md:text-2xl italic text-gray-800 max-w-3xl mx-auto mb-8">
                "The world is a book and those who do not travel read only one page."
            </p>
            <div className="w-12 h-[2px] bg-black mx-auto"></div>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-gray-400">St. Augustine</p>
        </section>
    );
};

export default Footer;
