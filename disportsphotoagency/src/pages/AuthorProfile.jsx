import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Twitter, Mail, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Skeleton } from "@/components/ui/skeleton";
import ArticleCard from "../components/news/ArticleCard";

export default function AuthorProfile() {
  const navigate = useNavigate();
  const [authorSlug, setAuthorSlug] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setAuthorSlug(urlParams.get('slug'));
  }, []);

  const { data: authors, isLoading: authorsLoading } = useQuery({
    queryKey: ['authors'],
    queryFn: () => base44.entities.Author.list(),
    initialData: [],
  });

  const { data: articles, isLoading: articlesLoading } = useQuery({
    queryKey: ['articles'],
    queryFn: () => base44.entities.NewsArticle.list("-published_date"),
    initialData: [],
  });

  const author = authors.find(a => a.slug === authorSlug);
  const authorArticles = articles.filter(a => a.author_id === author?.id);

  if (authorsLoading || !author) {
    return (
      <div className="min-h-screen p-4 md:p-6" style={{backgroundColor: '#1a1a1a'}}>
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-32 w-32 rounded-full mb-6" style={{backgroundColor: '#2a2a2a'}} />
          <Skeleton className="h-12 mb-4" style={{backgroundColor: '#2a2a2a'}} />
          <Skeleton className="h-6 mb-6" style={{backgroundColor: '#2a2a2a'}} />
          <Skeleton className="h-32" style={{backgroundColor: '#2a2a2a'}} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden" style={{backgroundColor: '#1a1a1a'}}>
      {/* Header */}
      <div className="border-b sticky top-0 z-10" style={{backgroundColor: '#222222', borderColor: '#2a2a2a'}}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl("Home"))}
            className="gap-2 hover:bg-gray-800 text-sm md:text-base"
            style={{color: '#b4d6e0'}}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>
      </div>

      {/* Author Hero */}
      <div className="py-12 md:py-16 px-4 md:px-6" style={{background: 'linear-gradient(135deg, #0f1f40 0%, #1a2f5a 100%)'}}>
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
            {author.avatar_url && (
              <img
                src={author.avatar_url}
                alt={author.name}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4"
                style={{borderColor: '#b4d6e0'}}
              />
            )}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                  {author.name}
                </h1>
                {author.featured && (
                  <Badge className="border-none" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
                    <Award className="w-4 h-4 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
              
              {author.title && (
                <p className="text-lg md:text-xl mb-4" style={{color: '#b4d6e0'}}>
                  {author.title}
                </p>
              )}

              {author.specialty && (
                <Badge variant="outline" className="mb-4 text-white border-white/20">
                  {author.specialty}
                </Badge>
              )}

              {author.bio && (
                <p className="text-base md:text-lg leading-relaxed mb-4" style={{color: '#ffffff'}}>
                  {author.bio}
                </p>
              )}

              <div className="flex items-center gap-4">
                {author.twitter && (
                  <a
                    href={`https://twitter.com/${author.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
                    style={{color: '#b4d6e0'}}
                  >
                    <Twitter className="w-5 h-5" />
                    @{author.twitter}
                  </a>
                )}
                {author.email && (
                  <a
                    href={`mailto:${author.email}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
                    style={{color: '#b4d6e0'}}
                  >
                    <Mail className="w-5 h-5" />
                    Contact
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Author Articles */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-white">
          Articles by {author.name} ({authorArticles.length})
        </h2>

        {articlesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {Array(6).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-lg" style={{backgroundColor: '#2a2a2a'}} />
            ))}
          </div>
        ) : authorArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {authorArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 md:py-20">
            <p className="text-base md:text-lg" style={{color: '#808185'}}>
              No articles published yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}