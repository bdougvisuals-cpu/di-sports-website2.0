import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Trophy } from "lucide-react";

export default function ScoresTicker() {
  const { data: scores, isLoading } = useQuery({
    queryKey: ['recentScores'],
    queryFn: () => base44.entities.FinalScore.list("-event_date"),
    initialData: [],
  });

  // Filter scores from last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const recentScores = scores.filter(score => {
    if (!score.event_date) return false;
    return new Date(score.event_date) >= sevenDaysAgo;
  });

  if (isLoading || recentScores.length === 0) return null;

  // Duplicate scores for seamless loop
  const duplicatedScores = [...recentScores, ...recentScores];

  return (
    <div className="overflow-hidden border-b" style={{ backgroundColor: '#0f1f40', borderColor: '#1a2f5a' }}>
      <div className="flex items-center">
        <div className="flex-shrink-0 px-3 py-2 flex items-center gap-2 border-r" style={{ backgroundColor: '#0a1528', borderColor: '#1a2f5a' }}>
          <Trophy className="w-4 h-4" style={{ color: '#b4d6e0' }} />
          <span className="text-xs font-bold uppercase" style={{ color: '#b4d6e0' }}>Scores</span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="flex animate-scroll">
            {duplicatedScores.map((score, index) => (
              <div
                key={`${score.id}-${index}`}
                className="flex-shrink-0 flex items-center gap-3 px-4 py-2 border-r"
                style={{ borderColor: '#1a2f5a' }}
              >
                <span className="text-xs font-semibold px-1.5 py-0.5 rounded" style={{ backgroundColor: '#b4d6e0', color: '#0f1f40' }}>
                  {score.sport}
                </span>
                <span className="text-white text-sm font-medium whitespace-nowrap">
                  {score.away_team} <span style={{ color: '#b4d6e0' }}>{score.away_score}</span>
                </span>
                <span style={{ color: '#808185' }}>@</span>
                <span className="text-white text-sm font-medium whitespace-nowrap">
                  {score.home_team} <span style={{ color: '#b4d6e0' }}>{score.home_score}</span>
                </span>
                <span className={`text-xs px-1.5 py-0.5 rounded ${
                  score.status === 'Live' ? 'bg-red-500 text-white' : 
                  score.status === 'Final' ? 'bg-green-600 text-white' : 
                  'bg-yellow-500 text-yellow-900'
                }`}>
                  {score.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}