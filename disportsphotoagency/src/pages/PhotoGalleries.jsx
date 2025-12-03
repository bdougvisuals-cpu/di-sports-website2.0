import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Search, Camera } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

import GalleryCard from "../components/galleries/GalleryCard";
import CategoryTabs from "../components/news/CategoryTabs";

export default function PhotoGalleries() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: galleries, isLoading } = useQuery({
    queryKey: ['galleries'],
    queryFn: () => base44.entities.PhotoGallery.list("-event_date"),
    initialData: [],
  });

  const filteredGalleries = galleries.filter(gallery => {
    const matchesCategory = activeCategory === "All" || gallery.category === activeCategory;
    const matchesSearch = !searchQuery || 
      gallery.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gallery.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen overflow-x-hidden" style={{backgroundColor: '#1a1a1a'}}>
      {/* Hero Section */}
      <div className="text-white py-6 md:py-8 px-4 md:px-6" style={{background: 'linear-gradient(135deg, #0f1f40 0%, #1a2f5a 100%)'}}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <Camera className="w-5 h-5 md:w-6 md:h-6" style={{color: '#b4d6e0'}} />
            <h2 className="text-lg md:text-2xl lg:text-3xl font-bold">Photo Galleries</h2>
          </div>
          <p className="text-sm md:text-lg mb-4 md:mb-6" style={{color: '#b4d6e0'}}>
            Professional sports photography available for editorial use
          </p>
          
          {/* Search Bar */}
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search galleries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 md:pl-12 h-10 md:h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300 backdrop-blur-sm text-sm"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Category Tabs */}
        <div className="mb-6 md:mb-8">
          <CategoryTabs 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* Results Count */}
        <div className="mb-4 md:mb-6">
          <p className="text-xs md:text-base" style={{color: '#808185'}}>
            {filteredGalleries.length} {filteredGalleries.length === 1 ? 'gallery' : 'galleries'} found
          </p>
        </div>

        {/* Gallery Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i}>
                <Skeleton className="h-56 rounded-t-lg mb-4" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-6 mb-2" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-4 mb-2" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-3" style={{backgroundColor: '#2a2a2a'}} />
              </div>
            ))}
          </div>
        ) : filteredGalleries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredGalleries.map((gallery, index) => (
              <GalleryCard key={gallery.id} gallery={gallery} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 md:py-20">
            <Camera className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4" style={{color: '#b4d6e0'}} />
            <p className="text-sm md:text-lg" style={{color: '#808185'}}>No galleries found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}