import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Image } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function GalleryCard({ gallery, index = 0 }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card 
        className="overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 border-none"
        onClick={() => navigate(createPageUrl("GalleryDetail") + `?id=${gallery.id}`)}
        style={{backgroundColor: '#2a2a2a'}}
      >
        <div className="relative h-56 overflow-hidden">
          <img
            src={gallery.cover_image}
            alt={gallery.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className="border-none font-semibold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
              {gallery.category}
            </Badge>
            {gallery.featured && (
              <Badge className="border-none font-semibold bg-yellow-500 text-yellow-900">
                Featured
              </Badge>
            )}
          </div>
          <div className="absolute bottom-3 right-3">
            <Badge variant="outline" className="backdrop-blur-sm bg-black/50 text-white border-white/20">
              <Image className="w-3 h-3 mr-1" />
              {gallery.images?.length || 0} photos
            </Badge>
          </div>
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-bold mb-2 line-clamp-2 text-white">
            {gallery.title}
          </h3>
          
          {gallery.description && (
            <p className="text-sm mb-4 line-clamp-2" style={{color: '#b4d6e0'}}>
              {gallery.description}
            </p>
          )}
          
          <div className="flex flex-wrap items-center gap-4 text-xs" style={{color: '#808185'}}>
            {gallery.photographer && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{gallery.photographer}</span>
              </div>
            )}
            {gallery.event_date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(gallery.event_date), "MMM d, yyyy")}</span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}