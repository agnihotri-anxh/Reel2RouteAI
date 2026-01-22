import React, { useState } from "react";
import { RiUploadCloud2Line } from "@remixicon/react";
import { useNavigate } from "react-router-dom";

const UploadSection = React.forwardRef(({ onUploadStart }, ref) => {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();

  const handleAnalyze = () => {
    if (url.trim()) {
      onUploadStart?.(); // trigger loading state in parent if needed
      // Navigate to results with the URL
      navigate("/results", { state: { videoUrl: url } });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onUploadStart?.();
      const fileUrl = URL.createObjectURL(file);
      navigate("/results", { state: { videoUrl: fileUrl } });
    }
  }

  return (
    <section ref={ref} className="w-full mt-12 mb-24 flex justify-center px-4">
      <div className="w-full max-w-4xl  p-10 md:p-16 text-center ">

        <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4 text-(--color-text-primary)">
          Begin your discovery
        </h2>

        <p className="text-(--color-text-secondary) mb-10 text-lg">
          Upload a reel or paste a link to uncover hidden gems.
        </p>

        {/* Drag & Drop Zone */}
        <label
          htmlFor="fileUpload"
          className="group border-2 border-dashed border-gray-200 rounded-2xl p-12 mb-8 
            flex flex-col items-center justify-center cursor-pointer 
            hover:border-black hover:bg-gray-50 transition-all duration-300"
        >
          <div className="bg-gray-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
            <RiUploadCloud2Line className="text-3xl text-(--color-text-primary)" />
          </div>
          <p className="text-[var(--color-text-primary) font-medium text-lg">Drag & drop your file here</p>
          <p className="text-sm text-(--color-text-secondary) mt-2">Supports MP4, MOV, JPG, PNG</p>
          <input
            type="file"
            accept="image/*,video/*"
            className="hidden"
            id="fileUpload"
            onChange={handleFileChange}
          />
        </label>

        <div className="relative max-w-xl mx-auto">
          <input
            className="w-full bg-white border border-gray-200 rounded-full px-6 py-4 pr-32 focus:outline-none focus:ring-2 focus:ring-black placeholder:text-gray-400"
            placeholder="Paste reel / video link..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
          />
          <button
            onClick={handleAnalyze}
            className="absolute right-2 top-2 bottom-2 bg-(--color-text-primary) text-white px-6 rounded-full font-medium hover:scale-105 transition-transform"
          >
            Analyze
          </button>
        </div>
      </div>
    </section>
  );
});

export default UploadSection;
