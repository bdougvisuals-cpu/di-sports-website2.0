import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Trophy, Wifi } from "lucide-react";
import { motion } from "framer-motion";

const API_KEY = "3";
const BASE_URL = "https://www.thesportsdb.com/api/v1/json/3";

const SPORT_IDS = {
  nba: "4387",
  nfl: "4391",
  soccer: "4328"
};

export default function ScoresTicker() {
  const [liveScores, setLiveScores] = useState([]);

  const fetchFootballScores = async () => {
    try {
      const response = await fetch(`${BASE_URL}/eventspastleague.php?id=${SPORT_IDS.soccer}`);
      const data = await response.json();
      
      if (data.events && data.events.length > 0) {
        return data.events.slice(0, 5).map(event => ({
          sport: "Football",
          home_team: event.strHomeTeam,
          away_team: event.strAwayTeam,
          home_score: parseInt(event.intHomeScore) || 0,
          away_score: parseInt(event.intAwayScore) || 0,
          status: event.strStatus === 'Match Finished' ? 'Final' : 'Live',
          league: event.strLeague || "Premier League",
          event_date: event.dateEvent,
          elapsed: event.strProgress
        }));
      }
      return [];
    } catch (error) {
      console.error("Error fetching football scores:", error);
      return [];
    }
  };

  const fetchNBAScores = async () => {
    try {
      const response = await fetch(`${BASE_URL}/eventspastleague.php?id=${SPORT_IDS.nba}`);
      const data = await response.json();
      
      if (data.events && data.events.length > 0) {
        return data.events.slice(0, 5).map(event => ({
          sport: "Basketball",
          home_team: event.strHomeTeam,
          away_team: event.strAwayTeam,
          home_score: parseInt(event.intHomeScore) || 0,
          away_score: parseInt(event.intAwayScore) || 0,
          status: event.strStatus === 'Match Finished' ? 'Final' : 'Live',
          league: event.strLeague || "NBA",
          event_date: event.dateEvent,
          elapsed: event.strProgress
        }));
      }
      return [];
    } catch (error) {
      console.error("Error fetching NBA scores:", error);
      return [];
    }
  };

  const fetchNFLScores = async () => {
    try {
      const response = await fetch(`${BASE_URL}/eventspastleague.php?id=${SPORT_IDS.nfl}`);
      const data = await response.json();
      
      if (data.events && data.events.length > 0) {
        return data.events.slice(0, 5).map(event => ({
          sport: "NFL",
          home_team: event.strHomeTeam,
          away_team: event.strAwayTeam,
          home_score: parseInt(event.intHomeScore) || 0,
          away_score: parseInt(event.intAwayScore) || 0,
          status: event.strStatus === 'Match Finished' ? 'Final' : 'Live',
          league: event.strLeague || "NFL",
          event_date: event.dateEvent,
          elapsed: event.strProgress
        }));
      }
      return [];
    } catch (error) {
      console.error("Error fetching NFL scores:", error);
      return [];
    }
  };

  const fetchAllLiveScores = async () => {
    const [football, nba, nfl] = await Promise.all([
      fetchFootballScores(),
      fetchNBAScores(),
      fetchNFLScores()
    ]);

    console.log('Fetched scores:', { football: football.length, nba: nba.length, nfl: nfl.length });

    const allScores = [...football, ...nba, ...nfl];
    setLiveScores(allScores);

    // Save to database
    allScores.forEach(async (score) => {
      try {
        await base44.entities.FinalScore.create({
          sport: score.sport,
          home_team: score.home_team,
          away_team: score.away_team,
          home_score: score.home_score,
          away_score: score.away_score,
          status: score.status,
          league: score.league,
          event_date: score.event_date ? `${score.event_date}T00:00:00` : new Date().toISOString(),
        });
      } catch (err) {
        // Ignore duplicates
      }
    });
  };

  useEffect(() => {
    fetchAllLiveScores();
    const interval = setInterval(fetchAllLiveScores, 30000);
    return () => clearInterval(interval);
  }, []);

  const { data: dbScores } = useQuery({
    queryKey: ['recentScores'],
    queryFn: () => base44.entities.FinalScore.list("-event_date", 10),
    initialData: [],
  });

  const displayScores = liveScores.length > 0 ? liveScores : dbScores;
  const hasLive = liveScores.length > 0;

  if (displayScores.length === 0) return null;

  return (
    <div className="border-b py-2 overflow-hidden" style={{backgroundColor: '#0f1f40', borderColor: '#1a2f5a'}}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold whitespace-nowrap" style={{color: '#b4d6e0'}}>
            {hasLive ? (
              <>
                <Wifi className="w-4 h-4 animate-pulse text-green-400" />
                <span className="hidden md:inline">LIVE SCORES</span>
                <span className="md:hidden">LIVE</span>
              </>
            ) : (
              <>
                <Trophy className="w-4 h-4" />
                <span className="hidden md:inline">RECENT SCORES</span>
                <span className="md:hidden">SCORES</span>
              </>
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: [0, -1000] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {[...displayScores, ...displayScores].map((score, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs whitespace-nowrap" style={{color: '#ffffff'}}>
                  <span className="text-xs px-1.5 py-0.5 rounded font-semibold" style={{backgroundColor: '#2a2a2a', color: '#b4d6e0'}}>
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
                  {score.status === "Live" && (
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-red-500 text-white animate-pulse">
                      LIVE {score.elapsed && `${score.elapsed}'`}
                    </span>
                  )}
                  {score.league && (
                    <span className="text-xs opacity-75">• {score.league}</span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}