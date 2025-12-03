import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

import ArticleCard from "../components/news/ArticleCard";
import CategoryTabs from "../components/news/CategoryTabs";

export default function AllArticles() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: articles, isLoading } = useQuery({
    queryKey: ['articles'],
    queryFn: () => base44.entities.NewsArticle.list("-published_date"),
    initialData: [],
  });

  // Filter to only show published articles (or scheduled articles past their date)
  const publishedArticles = articles.filter(a => {
    if (a.status === "published") return true;
    if (a.status === "scheduled" && a.scheduled_date && new Date(a.scheduled_date) <= new Date()) return true;
    if (!a.status) return true; // Legacy articles without status
    return false;
  });

  const filteredArticles = publishedArticles.filter(article => {
    const matchesCategory = activeCategory === "All" || article.category === activeCategory;
    const matchesSearch = !searchQuery || 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.subtitle?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen p-4 md:p-6 overflow-x-hidden" style={{backgroundColor: '#1a1a1a'}}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-white">
            All Articles
          </h1>
          <p className="text-sm md:text-lg mb-4 md:mb-6" style={{color: '#b4d6e0'}}>
            Browse our complete collection of sports news and photography
          </p>

          {/* Search Bar */}
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 md:w-5 md:h-5" style={{color: '#808185'}} />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 md:pl-12 h-10 md:h-12 text-white placeholder:text-gray-400 text-sm"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
            />
          </div>
        </div>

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
            {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Article Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {Array(9).fill(0).map((_, i) => (
              <div key={i}>
                <Skeleton className="h-48 rounded-t-lg mb-4" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-6 mb-2" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-4 mb-2" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-3" style={{backgroundColor: '#2a2a2a'}} />
              </div>
            ))}
          </div>
        ) : filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 md:py-20">
            <p className="text-sm md:text-lg" style={{color: '#808185'}}>No articles found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}