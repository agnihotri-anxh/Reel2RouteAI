import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Results/Navbar";
import Header from "../components/Results/Header";
import LocationsSidebar from "../components/Results/LocationsSidebar";
import ExplorationSection from "../components/Results/ExplorationSection";
import NearbyPlacesGrid from "../components/Results/NearbyPlacesGrid";

const Results = () => {
  const location = useLocation();
  const [videoUrl, setVideoUrl] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMounted(true);
    if (location.state?.videoUrl) {
      setVideoUrl(location.state.videoUrl);
    }
  }, [location]);

  return (
    <div className="w-full min-h-screen bg-white text-[#2D2420] antialiased">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <Header />

        {/* === TOP SECTION: SUGGESTIONS + VIDEO === */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <LocationsSidebar />
          <ExplorationSection videoUrl={videoUrl} mounted={mounted} />
        </div>

        {/* === BOTTOM SECTION: NEARBY PLACES === */}
        <section className="border-t border-gray-100 pt-16">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-serif text-[#111]">Nearby Experiences</h2>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">View All</a>
          </div>

          <NearbyPlacesGrid />
        </section>

      </div>
    </div>
  );
};

export default Results;
