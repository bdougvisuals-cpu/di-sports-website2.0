import React from "react";
import { Quote } from "lucide-react";

export default function PullQuote({ quote, author }) {
  return (
    <div className="my-8 md:my-12 py-6 md:py-8 px-6 md:px-10 border-l-4 relative" style={{backgroundColor: '#2a2a2a', borderColor: '#b4d6e0'}}>
      <Quote className="absolute top-4 right-4 w-12 h-12 md:w-16 md:h-16 opacity-10" style={{color: '#b4d6e0'}} />
      <blockquote className="text-xl md:text-2xl lg:text-3xl font-serif italic leading-relaxed text-white mb-3">
        "{quote}"
      </blockquote>
      {author && (
        <cite className="text-sm md:text-base not-italic font-semibold" style={{color: '#b4d6e0'}}>
          — {author}
        </cite>
      )}
    </div>
  );
}