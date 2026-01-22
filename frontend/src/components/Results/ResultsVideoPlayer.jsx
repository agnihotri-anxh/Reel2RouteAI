import React from "react";
import ReactPlayer from 'react-player';

const ResultsVideoPlayer = ({ videoUrl, mounted }) => {
    if (!mounted || !videoUrl) {
        return (
            <>
                <img src="https://funztour.in/wp-content/uploads/2024/06/Kashmir-ls-scaled.jpg" alt="Video frame" className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-105 transition-transform border border-white/30">
                        <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
                    </button>
                </div>
            </>
        );
    }

    const isInstagram = videoUrl.includes("instagram.com");
    if (isInstagram) {
        // Extract ID for embed
        // Supports /reel/ID or /p/ID
        const match = videoUrl.match(/(?:reel|p)\/([a-zA-Z0-9_-]+)/);
        const id = match ? match[1] : null;

        if (id) {
            return (
                <iframe
                    src={`https://www.instagram.com/reel/${id}/embed`}
                    className="w-full h-full object-cover"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency="true"
                    allowFullScreen="true"
                ></iframe>
            )
        }
    }

    return (
        <ReactPlayer
            url={videoUrl}
            width="100%"
            height="100%"
            controls={true}
            playing={true}
        />
    );
};

export default ResultsVideoPlayer;
