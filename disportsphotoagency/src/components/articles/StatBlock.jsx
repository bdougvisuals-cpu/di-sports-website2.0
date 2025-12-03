import React from "react";
import { TrendingUp } from "lucide-react";

export default function StatBlock({ stat, label, context }) {
  return (
    <div className="my-6 md:my-8 p-6 md:p-8 rounded-xl text-center" style={{backgroundColor: '#2a2a2a'}}>
      <div className="flex items-center justify-center gap-2 mb-3">
        <TrendingUp className="w-5 h-5 md:w-6 md:h-6" style={{color: '#b4d6e0'}} />
        <span className="text-sm md:text-base font-semibold uppercase tracking-wide" style={{color: '#808185'}}>
          Key Stat
        </span>
      </div>
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2" style={{color: '#b4d6e0'}}>
        {stat}
      </div>
      <div className="text-lg md:text-xl font-semibold text-white mb-2">
        {label}
      </div>
      {context && (
        <p className="text-sm md:text-base" style={{color: '#808185'}}>
          {context}
        </p>
      )}
    </div>
  );
}