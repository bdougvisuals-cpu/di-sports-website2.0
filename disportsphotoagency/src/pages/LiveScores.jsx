import React from "react";
import LiveScoresIntegration from "../components/scores/LiveScoresIntegration";

export default function LiveScores() {
  return (
    <div className="min-h-screen" style={{backgroundColor: '#1a1a1a'}}>
      {/* Hero Section */}
      <div className="text-white py-8 md:py-12 px-4 md:px-6" style={{background: 'linear-gradient(135deg, #0f1f40 0%, #1a2f5a 100%)'}}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Live Scores</h1>
          <p className="text-base md:text-lg" style={{color: '#b4d6e0'}}>
            Stay up to date with today's live scores and game schedules across multiple sports
          </p>
        </div>
      </div>

      {/* Live Scores Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <LiveScoresIntegration />
      </div>
    </div>
  );
}