import React from "react";
import { Link } from "react-router-dom";
import { Article } from "../../types";
import { Clock, Bookmark } from "lucide-react";
import { useApp } from "../../context/AppContext";

export const NewsCard: React.FC<{ article: Article }> = ({ article }) => {
  const { isBookmarked, toggleBookmark } = useApp();
  const bookmarked = isBookmarked(article.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow-md">
            {article.category}
          </span>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleBookmark(article.id);
          }}
          className={`absolute right-3 top-3 rounded-full p-2 backdrop-blur-md transition-colors ${bookmarked ? "bg-orange-500 text-white" : "bg-white/80 text-slate-700 hover:bg-white"}`}
          aria-label="Bookmark"
        >
          <Bookmark className="h-4 w-4 fill-current" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3 text-xs text-slate-500">
          <span>{article.publishedAt}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        <Link
          to={`/news/${article.id}`}
          className="transition-colors group-hover:text-blue-600"
        >
          <h3 className="mb-2 line-clamp-2 font-serif text-lg font-bold leading-snug text-slate-900">
            {article.title}
          </h3>
        </Link>

        <p className="mb-6 line-clamp-2 flex-1 text-sm text-slate-600">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2.5">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="text-xs font-semibold text-slate-800">
              {article.author.name}
            </span>
          </div>
          <Link
            to={`/news/${article.id}`}
            className="text-xs font-bold text-blue-600 hover:text-blue-700"
          >
            Read Article →
          </Link>
        </div>
      </div>
    </article>
  );
};
