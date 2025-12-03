import React from "react";
import { Calendar, Clock, Twitter, Mail } from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function AuthorByline({ author, publishedDate, readingTime, showBio = false }) {
  const navigate = useNavigate();

  return (
    <div className="border-y py-6 my-6" style={{borderColor: '#2a2a2a'}}>
      <div className="flex items-start gap-4">
        {author?.avatar_url && (
          <img
            src={author.avatar_url}
            alt={author.name}
            className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => author.slug && navigate(createPageUrl("AuthorProfile") + `?slug=${author.slug}`)}
          />
        )}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h3 
              className="text-base md:text-lg font-bold text-white cursor-pointer hover:underline"
              onClick={() => author?.slug && navigate(createPageUrl("AuthorProfile") + `?slug=${author.slug}`)}
            >
              {author?.name || "DI Sports Staff"}
            </h3>
            {author?.title && (
              <span className="text-sm" style={{color: '#808185'}}>
                {author.title}
              </span>
            )}
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm" style={{color: '#808185'}}>
            {publishedDate && (
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{format(new Date(publishedDate), "MMMM d, yyyy")}</span>
              </div>
            )}
            {readingTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{readingTime} min read</span>
              </div>
            )}
          </div>

          {showBio && author?.bio && (
            <p className="mt-3 text-sm md:text-base" style={{color: '#b4d6e0'}}>
              {author.bio}
            </p>
          )}

          {showBio && (author?.twitter || author?.email) && (
            <div className="flex items-center gap-3 mt-3">
              {author.twitter && (
                <a
                  href={`https://twitter.com/${author.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm hover:underline"
                  style={{color: '#b4d6e0'}}
                >
                  <Twitter className="w-4 h-4" />
                  @{author.twitter}
                </a>
              )}
              {author.email && (
                <a
                  href={`mailto:${author.email}`}
                  className="flex items-center gap-1 text-sm hover:underline"
                  style={{color: '#b4d6e0'}}
                >
                  <Mail className="w-4 h-4" />
                  Email
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}