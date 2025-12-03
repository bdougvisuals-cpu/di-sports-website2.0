import React from "react";
import { TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Badge } from "@/components/ui/badge";

export default function TrendingSection({ articles }) {
  const navigate = useNavigate();

  if (!articles || articles.length === 0) return null;

  return (
    <div className="mb-8 md:mb-12">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <TrendingUp className="w-5 h-5 md:w-6 md:h-6" style={{color: '#b4d6e0'}} />
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">Trending Now</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {articles.slice(0, 4).map((article, index) => (
          <div
            key={article.id}
            onClick={() => navigate(createPageUrl("ArticleDetail") + `?id=${article.id}`)}
            className="group cursor-pointer"
          >
            <div className="relative h-48 rounded-lg overflow-hidden mb-3">
              <img
                src={article.image_url}
                alt={article.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute top-3 left-3">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full font-bold text-sm" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
                  <TrendingUp className="w-4 h-4" />
                  #{index + 1}
                </div>
              </div>
            </div>
            <Badge className="mb-2" style={{backgroundColor: '#2a2a2a', color: '#b4d6e0'}}>
              {article.category}
            </Badge>
            <h3 className="text-base md:text-lg font-bold text-white line-clamp-2 group-hover:underline">
              {article.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}