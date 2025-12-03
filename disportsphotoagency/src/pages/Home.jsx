import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, TrendingUp, LogIn, UserCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

import FeaturedArticle from "../components/news/FeaturedArticle";
import ArticleCard from "../components/news/ArticleCard";
import TrendingSection from "../components/home/TrendingSection";
import ScoresTicker from "../components/scores/ScoresTicker";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authenticated = await base44.auth.isAuthenticated();
        setIsAuthenticated(authenticated);
        if (authenticated) {
          const currentUser = await base44.auth.me();
          setUser(currentUser);
        }
      } catch (error) {
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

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

  const featuredArticle = publishedArticles.find(a => a.featured);
  const trendingArticles = publishedArticles.filter(a => a.trending).slice(0, 4);
  
  const latestArticles = publishedArticles
    .filter(article => !article.featured)
    .slice(0, 6);

  const handleLogin = () => {
    base44.auth.redirectToLogin(window.location.pathname);
  };

  const handleLogout = () => {
    base44.auth.logout();
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{backgroundColor: '#1a1a1a'}}>
      {/* Scores Ticker */}
      <ScoresTicker />
      
      {/* Hero Section */}
      <div className="text-white py-6 md:py-8 px-4 md:px-6" style={{background: 'linear-gradient(135deg, #0f1f40 0%, #1a2f5a 100%)'}}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <TrendingUp className="w-5 h-5 md:w-6 md:h-6" style={{color: '#b4d6e0'}} />
            <h2 className="text-lg md:text-2xl lg:text-3xl font-bold">Latest Sports News</h2>
          </div>
          <p className="text-sm md:text-lg mb-4 md:mb-6" style={{color: '#b4d6e0'}}>
            Your premier source for sports photography and breaking news
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Featured Article */}
        {isLoading ? (
          <Skeleton className="h-[350px] md:h-[500px] lg:h-[600px] rounded-2xl mb-6 md:mb-8" style={{backgroundColor: '#2a2a2a'}} />
        ) : (
          featuredArticle && (
            <div className="mb-8 md:mb-12">
              <FeaturedArticle article={featuredArticle} />
            </div>
          )
        )}

        {/* Trending Section */}
        {!isLoading && trendingArticles.length > 0 && (
          <TrendingSection articles={trendingArticles} />
        )}

        {/* Latest Articles */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-4 md:mb-6">
            Latest Articles
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i}>
                <Skeleton className="h-48 rounded-t-lg mb-4" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-6 mb-2" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-4 mb-2" style={{backgroundColor: '#2a2a2a'}} />
                <Skeleton className="h-3" style={{backgroundColor: '#2a2a2a'}} />
              </div>
            ))}
          </div>
        ) : latestArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {latestArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 md:py-20">
            <p className="text-sm md:text-lg" style={{color: '#808185'}}>No articles found.</p>
          </div>
        )}
      </div>

      {/* Login Section */}
      <div className="border-t py-8 md:py-12" style={{backgroundColor: '#222222', borderColor: '#2a2a2a'}}>
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          {isAuthenticated ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 mb-4">
                <UserCircle className="w-8 h-8" style={{color: '#b4d6e0'}} />
                <div>
                  <h3 className="text-xl font-bold text-white">Welcome, {user?.full_name || user?.email}</h3>
                  <p className="text-sm" style={{color: '#808185'}}>{user?.email}</p>
                </div>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                style={{borderColor: '#3a3a3a', color: '#b4d6e0'}}
              >
                Log Out
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Work with DI Sports?
              </h3>
              <p className="text-base md:text-lg mb-6" style={{color: '#b4d6e0'}}>
                Photographers and writers - log in to submit your photos and articles
              </p>
              <Button
                onClick={handleLogin}
                className="gap-2"
                style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}
              >
                <LogIn className="w-5 h-5" />
                Team Member Login
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}