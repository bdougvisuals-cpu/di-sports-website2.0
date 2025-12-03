import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Trophy } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function ScoreCard({ score, index = 0 }) {
  const isHomeWinner = score.home_score > score.away_score;
  const isAwayWinner = score.away_score > score.home_score;
  const isDraw = score.home_score === score.away_score;

  const statusColors = {
    Final: "bg-green-100 text-green-800 border-green-200",
    Live: "bg-red-100 text-red-800 border-red-200 animate-pulse",
    Scheduled: "bg-blue-100 text-blue-800 border-blue-200"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300" style={{backgroundColor: '#2a2a2a'}}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <Badge className="border-none font-semibold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
              {score.sport}
            </Badge>
            <Badge variant="outline" className={`${statusColors[score.status]} border font-semibold`}>
              {score.status}
            </Badge>
          </div>

          {/* Event Name */}
          {score.event_name && (
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{color: '#b4d6e0'}}>
              <Trophy className="w-4 h-4" style={{color: '#b4d6e0'}} />
              {score.event_name}
            </h3>
          )}

          {/* Teams and Scores */}
          <div className="space-y-3 mb-4">
            {/* Home Team */}
            <div className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
              isHomeWinner ? 'bg-green-900/30 border-2 border-green-600' : ''
            }`} style={!isHomeWinner ? {backgroundColor: '#333333'} : {}}>
              <div className="flex items-center gap-2">
                {isHomeWinner && <Trophy className="w-4 h-4 text-green-400" />}
                <span className={`font-semibold ${isHomeWinner ? 'text-green-300' : 'text-white'}`}>
                  {score.home_team}
                </span>
              </div>
              <span className={`text-2xl font-bold ${isHomeWinner ? 'text-green-400' : ''}`} style={!isHomeWinner ? {color: '#b4d6e0'} : {}}>
                {score.home_score}
              </span>
            </div>

            {/* Away Team */}
            <div className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
              isAwayWinner ? 'bg-green-900/30 border-2 border-green-600' : ''
            }`} style={!isAwayWinner ? {backgroundColor: '#333333'} : {}}>
              <div className="flex items-center gap-2">
                {isAwayWinner && <Trophy className="w-4 h-4 text-green-400" />}
                <span className={`font-semibold ${isAwayWinner ? 'text-green-300' : 'text-white'}`}>
                  {score.away_team}
                </span>
              </div>
              <span className={`text-2xl font-bold ${isAwayWinner ? 'text-green-400' : ''}`} style={!isAwayWinner ? {color: '#b4d6e0'} : {}}>
                {score.away_score}
              </span>
            </div>
          </div>

          {/* Footer Info */}
          <div className="flex flex-col gap-2 pt-3 border-t" style={{borderColor: '#3a3a3a'}}>
            {score.event_date && (
              <div className="flex items-center gap-2 text-xs" style={{color: '#808185'}}>
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(score.event_date), "MMM d, yyyy 'at' h:mm a")}</span>
              </div>
            )}
            {score.location && (
              <div className="flex items-center gap-2 text-xs" style={{color: '#808185'}}>
                <MapPin className="w-3 h-3" />
                <span>{score.location}</span>
              </div>
            )}
            {score.league && (
              <div className="text-xs font-medium" style={{color: '#b4d6e0'}}>
                {score.league}
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}