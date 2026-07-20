import React from "react";
import { useApp } from "../context/AppContext";
import { DUMMY_ARTICLES } from "../data/dummyData";
import { NewsCard } from "../components/news/NewsCard";
import { Bookmark } from "lucide-react";

export const BookmarksPage: React.FC = () => {
  const { bookmarks } = useApp();
  const bookmarkedArticles = DUMMY_ARTICLES.filter((a) =>
    bookmarks.includes(a.id),
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-2 flex items-center gap-2">
          <Bookmark className="h-6 w-6 fill-current text-orange-500" />
          <h1 className="font-serif text-3xl font-black text-slate-900 sm:text-4xl">
            Saved Articles
          </h1>
        </div>
        <p className="mb-10 text-sm text-slate-600">
          Access your bookmarked reading list anytime.
        </p>

        {bookmarkedArticles.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {bookmarkedArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-100 bg-white py-24 text-center">
            <Bookmark className="mx-auto mb-4 h-12 w-12 text-slate-300" />
            <h3 className="mb-2 font-serif text-xl font-bold text-slate-800">
              No saved articles yet
            </h3>
            <p className="text-sm text-slate-500">
              Click the bookmark icon on any news card to save stories for
              later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
