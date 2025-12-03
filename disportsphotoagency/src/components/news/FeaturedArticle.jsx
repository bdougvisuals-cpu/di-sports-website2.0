import React from "react";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function FeaturedArticle({ article }) {
  const navigate = useNavigate();

  if (!article) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative h-[350px] md:h-[500px] lg:h-[600px] rounded-xl md:rounded-2xl overflow-hidden cursor-pointer group"
      onClick={() => navigate(createPageUrl("ArticleDetail") + `?id=${article.id}`)}
    >
      <img
        src={article.image_url}
        alt={article.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 lg:p-10">
        <div className="flex items-center gap-2 mb-2 md:mb-4 flex-wrap">
          <Badge className="border-none px-2 py-1 text-xs font-semibold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
            Featured
          </Badge>
          <Badge variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white/20 text-xs">
            {article.category}
          </Badge>
        </div>
        
        <h1 className="text-xl md:text-3xl lg:text-5xl font-bold text-white mb-2 md:mb-4 leading-tight">
          {article.title}
        </h1>
        
        {article.subtitle && (
          <p className="text-xs md:text-lg lg:text-xl text-gray-200 mb-3 md:mb-6 max-w-3xl line-clamp-2">
            {article.subtitle}
          </p>
        )}
        
        <div className="flex items-center gap-3 md:gap-6 text-gray-300 flex-wrap text-xs md:text-sm">
          {article.author && (
            <div className="flex items-center gap-1 md:gap-2">
              <User className="w-3 h-3 md:w-4 md:h-4" />
              <span>{article.author}</span>
            </div>
          )}
          {article.published_date && (
            <div className="flex items-center gap-1 md:gap-2">
              <Calendar className="w-3 h-3 md:w-4 md:h-4" />
              <span>
                {format(new Date(article.published_date), "MMM d, yyyy")}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}