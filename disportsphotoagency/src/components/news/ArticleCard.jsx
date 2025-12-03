import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ArticleCard({ article, index = 0 }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card 
        className="overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 border-none"
        onClick={() => navigate(createPageUrl("ArticleDetail") + `?id=${article.id}`)}
        style={{backgroundColor: '#2a2a2a'}}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={article.image_url}
            alt={article.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 left-3">
            <Badge className="border-none font-semibold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
              {article.category}
            </Badge>
          </div>
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:transition-colors text-white">
            {article.title}
          </h3>
          
          {article.subtitle && (
            <p className="text-sm mb-4 line-clamp-2" style={{color: '#b4d6e0'}}>
              {article.subtitle}
            </p>
          )}
          
          <div className="flex items-center gap-4 text-xs" style={{color: '#808185'}}>
            {article.author && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{article.author}</span>
              </div>
            )}
            {article.published_date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(article.published_date), "MMM d")}</span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}