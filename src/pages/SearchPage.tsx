import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { DUMMY_ARTICLES } from "../data/dummyData";
import { NewsCard } from "../components/news/NewsCard";
import { Search } from "lucide-react";

export const SearchPage: React.FC = () => {
  const { searchQuery, setSearchQuery } = useApp();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const results = DUMMY_ARTICLES.filter((article) => {
    const q = localQuery.toLowerCase();
    return (
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q) ||
      article.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search Header Input */}
        <div className="mb-10 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
          <h1 className="mb-4 font-serif text-3xl font-black text-slate-900">
            Search Global Archive
          </h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => {
                setLocalQuery(e.target.value);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search by keywords, titles, categories, or tags..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-base transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-slate-800">
            Search Results{" "}
            <span className="text-blue-600">({results.length})</span>
          </h2>
        </div>

        {/* Results Grid */}
        {results.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {results.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-100 bg-white py-20 text-center">
            <h3 className="mb-2 font-serif text-xl font-bold text-slate-800">
              No matching stories found
            </h3>
            <p className="text-sm text-slate-500">
              Try broadening your search terms or exploring popular categories.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
