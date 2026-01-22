import React, { useRef, useState } from "react";
import HeroSection from "../components/Home/HeroSection";
import Navbar from "../components/Home/Navbar";
import IntroSection from "../components/Home/IntroSection";
import CallToAction from "../components/Home/CallToAction";
import UploadSection from "../components/Home/UploadSection";
import Footer from "../components/Home/Footer";

const Home = () => {
  const [status, setStatus] = useState("idle");
  const uploadRef = useRef(null);

  const scrollToUpload = () => {
    uploadRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full min-h-screen bg-white text-[#2D2420] antialiased">
      <HeroSection scrollToUpload={scrollToUpload} />
      <Navbar />
      <IntroSection />
      <CallToAction scrollToUpload={scrollToUpload} />

      <div ref={uploadRef} className="bg-[#F7F5F2] py-20">
        <UploadSection onUploadStart={() => setStatus("loading")} />
      </div>

      <Footer />
    </div>
  );
};

export default Home;
