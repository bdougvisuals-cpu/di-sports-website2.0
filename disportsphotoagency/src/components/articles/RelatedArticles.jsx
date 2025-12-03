import React from "react";
import ArticleCard from "../news/ArticleCard";

export default function RelatedArticles({ articles, title = "Related Articles" }) {
  if (!articles || articles.length === 0) return null;

  return (
    <div className="mt-12 md:mt-16">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-white">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {articles.map((article, index) => (
          <ArticleCard key={article.id} article={article} index={index} />
        ))}
      </div>
    </div>
  );
}