import React from "react";
import { useSearchParams } from "react-router-dom";
import { CATEGORIES } from "../constants/config";
import { DUMMY_ARTICLES } from "../data/dummyData";
import { NewsCard } from "../components/news/NewsCard";
import { NewsCategory } from "../types";
import { Layers } from "lucide-react";

export const CategoriesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Widen the type union to allow "All" alongside NewsCategory values
  const selectedCat =
    (searchParams.get("cat") as NewsCategory | "All") || "All";

  const filteredArticles =
    selectedCat === "All"
      ? DUMMY_ARTICLES
      : DUMMY_ARTICLES.filter((a) => a.category === selectedCat);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-2 flex items-center gap-2">
            <Layers className="h-6 w-6 text-blue-600" />
            <h1 className="font-serif text-3xl font-black text-slate-900 sm:text-4xl">
              Explore Categories
            </h1>
          </div>
          <p className="text-sm text-slate-600">
            Browse curated journalism across global beats and specialized
            topics.
          </p>
        </div>

        {/* Category Pills Filter */}
        <div className="mb-12 flex flex-wrap gap-3 border-b border-slate-200 pb-6">
          <button
            onClick={() => setSearchParams({})}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${selectedCat === "All" ? "bg-blue-600 text-white shadow-md" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"}`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSearchParams({ cat })}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${selectedCat === cat ? "bg-blue-600 text-white shadow-md" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-100 bg-white py-20 text-center">
            <h3 className="mb-2 font-serif text-xl font-bold text-slate-800">
              No articles found in this category
            </h3>
            <p className="text-sm text-slate-500">
              Check back later for newly published reports.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
