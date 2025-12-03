import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Wifi, WifiOff } from "lucide-react";

// TODO: Replace with actual API endpoint once confirmed
const SPORTS_API_KEY = "4e323767f6eff6f1b7a2ed55c06a9853";
const API_BASE_URL = "https://api.api-football.com/v3"; // This will need to be updated

export default function LiveScoresFeed() {
  const [liveScores, setLiveScores] = useState([]);
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const fetchLiveScores = async () => {
    try {
      // This is a placeholder - needs to be updated with actual API endpoints
      // Different sports will have different endpoints
      
      const sports = [
        { name: 'Soccer', endpoint: '/fixtures', params: 'live=all' },
        { name: 'Basketball', endpoint: '/games', params: 'live=all' },
        { name: 'Baseball', endpoint: '/games', params: 'live=all' },
        // Add other sports as needed
      ];

      const allScores = [];

      // TODO: Implement actual API calls once we know the API service
      // For now, using mock data structure
      
      // Example API call structure (uncomment when API confirmed):
      /*
      for (const sport of sports) {
        const response = await fetch(
          `${API_BASE_URL}${sport.endpoint}?${sport.params}`,
          {
            headers: {
              'x-rapidapi-key': SPORTS_API_KEY,
              'x-rapidapi-host': 'api-football-v1.p.rapidapi.com'
            }
          }
        );
        
        const data = await response.json();
        const formattedScores = formatScores(data, sport.name);
        allScores.push(...formattedScores);
      }
      */

      setLiveScores(allScores);
      setLastUpdate(new Date());
      setIsConnected(true);
    } catch (error) {
      console.error("Error fetching live scores:", error);
      setIsConnected(false);
    }
  };

  const formatScores = (data, sportType) => {
    // TODO: Format based on actual API response structure
    // This will vary by API provider
    return [];
  };

  useEffect(() => {
    // Fetch immediately
    fetchLiveScores();

    // Refresh every 30 seconds for live updates
    const interval = setInterval(fetchLiveScores, 30000);

    return () => clearInterval(interval);
  }, []);

  if (liveScores.length === 0) {
    return (
      <div className="flex items-center justify-center gap-2 py-2 px-4 text-xs" style={{color: '#808185'}}>
        <Trophy className="w-4 h-4" />
        <span>No live games at the moment</span>
        {!isConnected && <WifiOff className="w-4 h-4 text-red-500" />}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div className="flex items-center gap-2 text-xs px-4" style={{color: '#808185'}}>
        <Wifi className="w-4 h-4 text-green-500 animate-pulse" />
        <span className="hidden md:inline">LIVE</span>
      </div>
      
      <motion.div
        className="flex gap-6"
        animate={{ x: [0, -1000] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {[...liveScores, ...liveScores].map((score, idx) => (
          <div 
            key={idx} 
            className="flex items-center gap-2 text-xs whitespace-nowrap"
            style={{color: '#ffffff'}}
          >
            <span className="text-xs px-2 py-0.5 rounded" style={{backgroundColor: '#2a2a2a', color: '#b4d6e0'}}>
              {score.sport}
            </span>
            <span className="font-semibold">{score.home_team}</span>
            <span className="px-2 py-0.5 rounded font-bold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
              {score.home_score}
            </span>
            <span style={{color: '#808185'}}>-</span>
            <span className="px-2 py-0.5 rounded font-bold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
              {score.away_score}
            </span>
            <span className="font-semibold">{score.away_team}</span>
            <span className="px-2 py-0.5 rounded text-xs font-bold bg-red-500 text-white animate-pulse">
              LIVE • {score.time}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}