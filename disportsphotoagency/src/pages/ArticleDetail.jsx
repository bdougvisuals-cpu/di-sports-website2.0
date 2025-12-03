import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Lock, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Skeleton } from "@/components/ui/skeleton";

import AuthorByline from "../components/articles/AuthorByline";
import ShareButtons from "../components/articles/ShareButtons";
import PullQuote from "../components/articles/PullQuote";
import StatBlock from "../components/articles/StatBlock";
import RelatedArticles from "../components/articles/RelatedArticles";
import Breadcrumbs from "../components/layout/Breadcrumbs";
import ScoresTicker from "../components/scores/ScoresTicker";

export default function ArticleDetail() {
  const navigate = useNavigate();
  const [articleId, setArticleId] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setArticleId(urlParams.get('id'));
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setIsAdmin(currentUser?.role === 'admin');
        setUserType(currentUser?.user_type);
      } catch (error) {
        setIsAdmin(false);
        setUserType(null);
      }
    };
    fetchUser();
  }, []);

  const { data: articles } = useQuery({
    queryKey: ['articles'],
    queryFn: () => base44.entities.NewsArticle.list("-published_date"),
    initialData: [],
  });

  const { data: authors } = useQuery({
    queryKey: ['authors'],
    queryFn: () => base44.entities.Author.list(),
    initialData: [],
  });

  const article = articles.find(a => a.id === articleId);
  const author = article?.author_id ? authors.find(a => a.id === article.author_id) : null;
  
  const relatedArticles = articles
    .filter(a => a.id !== articleId && a.category === article?.category)
    .slice(0, 3);

  // Admins, editors, and writers can edit articles
  const canEdit = isAdmin || userType === 'editor' || userType === 'writer';

  if (!article) {
    return (
      <div className="min-h-screen p-4 md:p-6" style={{backgroundColor: '#1a1a1a'}}>
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-8 w-32 mb-6" style={{backgroundColor: '#2a2a2a'}} />
          <Skeleton className="h-64 md:h-96 mb-6 rounded-2xl" style={{backgroundColor: '#2a2a2a'}} />
          <Skeleton className="h-12 mb-4" style={{backgroundColor: '#2a2a2a'}} />
          <Skeleton className="h-6 mb-6" style={{backgroundColor: '#2a2a2a'}} />
          <Skeleton className="h-32" style={{backgroundColor: '#2a2a2a'}} />
        </div>
      </div>
    );
  }

  return (
        <div className="min-h-screen" style={{backgroundColor: '#1a1a1a'}}>
          {/* Scores Ticker */}
          <ScoresTicker />

          {/* Header */}
      <div className="border-b sticky top-0 z-10" style={{backgroundColor: '#222222', borderColor: '#2a2a2a'}}>
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl("Home"))}
            className="gap-2 hover:bg-gray-800 text-sm md:text-base"
            style={{color: '#b4d6e0'}}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          
          {canEdit && (
            <Button
              onClick={() => navigate(createPageUrl("ArticleEditor") + `?id=${articleId}`)}
              className="gap-2 text-sm md:text-base"
              style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}
            >
              <Pencil className="w-4 h-4" />
              <span className="hidden sm:inline">Edit Article</span>
              <span className="sm:hidden">Edit</span>
            </Button>
          )}
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          items={[
            { label: article.category, url: createPageUrl("AllArticles") + `?category=${article.category}` },
            { label: article.title }
          ]}
        />

        {/* Category Badge */}
        <div className="mb-4 md:mb-6 flex items-center gap-3">
          <Badge className="border-none px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}>
            {article.category}
          </Badge>
          {article.premium && (
            <Badge className="border-none px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold bg-yellow-500 text-yellow-900">
              <Lock className="w-3 h-3 mr-1" />
              Premium
            </Badge>
          )}
          {article.trending && (
            <Badge className="border-none px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold bg-red-500 text-white">
              Trending
            </Badge>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight text-white">
          {article.title}
        </h1>

        {/* Subtitle */}
        {article.subtitle && (
          <p className="text-lg md:text-xl mb-4 md:mb-6 leading-relaxed" style={{color: '#b4d6e0'}}>
            {article.subtitle}
          </p>
        )}

        {/* Author Byline */}
        <AuthorByline
          author={author || { name: article.author_name || "DI Sports Staff" }}
          publishedDate={article.published_date}
          readingTime={article.reading_time}
          showBio={true}
        />

        {/* Featured Image */}
        <div className="relative mb-6 md:mb-8">
          <div className="relative h-[300px] md:h-[400px] lg:h-[600px] rounded-2xl overflow-hidden">
            <img
              src={article.image_url}
              alt={article.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          
          {/* Photo Credit */}
          {article.photo_credit && (
            <div className="mt-3 p-3 rounded-lg" style={{backgroundColor: '#2a2a2a'}}>
              <p className="text-sm" style={{color: '#b4d6e0'}}>
                📸 Photo by: <span className="font-semibold text-white">{article.photo_credit}</span>
              </p>
              {article.photo_caption && (
                <p className="text-xs mt-1" style={{color: '#808185'}}>
                  {article.photo_caption}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Share Buttons */}
        <ShareButtons 
          url={window.location.href}
          title={article.title}
          description={article.subtitle}
        />

        {/* Article Content - Rendered as HTML */}
        <div className="prose prose-lg max-w-none mb-6 md:mb-8">
          <style>{`
            .article-content,
            .article-content * {
              color: white !important;
            }
            .article-content p {
              font-size: 1.125rem;
              line-height: 1.75;
              margin-bottom: 1.5rem;
            }
            .article-content strong {
              font-weight: 700;
            }
            .article-content em {
              font-style: italic;
            }
            .article-content h1, .article-content h2, .article-content h3 {
              font-weight: bold;
              margin-top: 2rem;
              margin-bottom: 1rem;
            }
            .article-content h1 {
              font-size: 2rem;
            }
            .article-content h2 {
              font-size: 1.5rem;
            }
            .article-content h3 {
              font-size: 1.25rem;
            }
            .article-content ul, .article-content ol {
              margin-bottom: 1.5rem;
              padding-left: 2rem;
            }
            .article-content li {
              margin-bottom: 0.5rem;
            }
            .article-content a {
              color: #b4d6e0 !important;
              text-decoration: underline;
            }
            @media (max-width: 768px) {
              .article-content p {
                font-size: 1rem;
              }
            }
          `}</style>
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>

        {/* Pull Quote */}
        {article.pull_quote && (
          <PullQuote 
            quote={article.pull_quote} 
            author={author?.name || article.author_name}
          />
        )}

        {/* Stat Block */}
        {article.stat_highlight && (
          <StatBlock 
            stat={article.stat_highlight.split(':')[0]} 
            label={article.stat_highlight.split(':')[1] || "Key Statistic"}
          />
        )}

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex items-center gap-3 flex-wrap mb-8 md:mb-12 pt-6 md:pt-8 border-t" style={{borderColor: '#2a2a2a'}}>
            {article.tags.map((tag, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="transition-colors text-xs md:text-sm cursor-pointer hover:bg-gray-800"
                style={{backgroundColor: '#2a2a2a', color: '#b4d6e0', borderColor: '#3a3a3a'}}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="border-t py-8 md:py-12" style={{backgroundColor: '#222222', borderColor: '#2a2a2a'}}>
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <RelatedArticles articles={relatedArticles} />
          </div>
        </div>
      )}
    </div>
  );
}