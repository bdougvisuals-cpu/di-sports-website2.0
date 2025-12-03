import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Download, Image as ImageIcon } from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Skeleton } from "@/components/ui/skeleton";

export default function GalleryDetail() {
  const navigate = useNavigate();
  const [galleryId, setGalleryId] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setGalleryId(urlParams.get('id'));
  }, []);

  const { data: galleries } = useQuery({
    queryKey: ['galleries'],
    queryFn: () => base44.entities.PhotoGallery.list("-event_date"),
    initialData: [],
  });

  const gallery = galleries.find(g => g.id === galleryId);

  if (!gallery) {
    return (
      <div className="min-h-screen p-4 md:p-6" style={{backgroundColor: '#1a1a1a'}}>
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-8 w-32 mb-6" style={{backgroundColor: '#2a2a2a'}} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
            {Array(12).fill(0).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-lg" style={{backgroundColor: '#2a2a2a'}} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{backgroundColor: '#1a1a1a'}}>
      {/* Header */}
      <div className="border-b sticky top-0 z-10" style={{backgroundColor: '#222222', borderColor: '#2a2a2a'}}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate(createPageUrl("PhotoGalleries"))}
              className="gap-2 hover:bg-gray-800 text-sm md:text-base"
              style={{color: '#b4d6e0'}}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Galleries</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Gallery Info */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4 flex-wrap">
            <Badge className="border-none px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
              {gallery.category}
            </Badge>
            <Badge variant="outline" className="text-xs md:text-sm" style={{backgroundColor: '#2a2a2a', color: '#b4d6e0', borderColor: '#3a3a3a'}}>
              <ImageIcon className="w-3 h-3 mr-1" />
              {gallery.images?.length || 0} photos
            </Badge>
          </div>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-white">
            {gallery.title}
          </h1>

          {gallery.description && (
            <p className="text-base md:text-lg mb-4 md:mb-6" style={{color: '#b4d6e0'}}>
              {gallery.description}
            </p>
          )}

          {gallery.event_name && (
            <p className="text-base md:text-lg mb-3 md:mb-4 font-semibold" style={{color: '#b4d6e0'}}>
              {gallery.event_name}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b" style={{borderColor: '#2a2a2a'}}>
            {gallery.photographer && (
              <div className="flex items-center gap-2 text-sm md:text-base" style={{color: '#808185'}}>
                <User className="w-4 h-4 md:w-5 md:h-5" />
                <span className="font-medium">{gallery.photographer}</span>
              </div>
            )}
            {gallery.event_date && (
              <div className="flex items-center gap-2 text-sm md:text-base" style={{color: '#808185'}}>
                <Calendar className="w-4 h-4 md:w-5 md:h-5" />
                <span>{format(new Date(gallery.event_date), "MMMM d, yyyy")}</span>
              </div>
            )}
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
          {gallery.images?.map((imageUrl, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setSelectedImage(imageUrl)}
            >
              <img
                src={imageUrl}
                alt={`${gallery.title} - Image ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{backgroundColor: 'rgba(0,0,0,0.95)'}}
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:opacity-70 transition-opacity"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img
            src={selectedImage}
            alt="Full size"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}