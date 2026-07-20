import React from "react";
import { Link } from "react-router-dom";
import { DUMMY_ARTICLES } from "../../data/dummyData";
import { CATEGORIES } from "../../constants/config";
import { Flame } from "lucide-react";

export const Sidebar: React.FC = () => {
  const trendingArticles = DUMMY_ARTICLES.filter((a) => a.isTrending).slice(
    0,
    4,
  );

  return (
    <aside className="flex flex-col gap-8">
      {/* Trending Section */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Flame className="h-5 w-5 text-orange-500" />
          <h3 className="font-serif text-lg font-bold text-slate-900">
            Trending Now
          </h3>
        </div>
        <div className="flex flex-col gap-4">
          {trendingArticles.map((article, index) => (
            <Link
              key={article.id}
              to={`/news/${article.id}`}
              className="group flex gap-4"
            >
              <span className="font-serif text-2xl font-black text-slate-300 transition-colors group-hover:text-blue-600">
                0{index + 1}
              </span>
              <div className="flex flex-col">
                <span className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  {article.category}
                </span>
                <h4 className="line-clamp-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                  {article.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Categories Widget */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h3 className="mb-4 border-b border-slate-100 pb-3 font-serif text-lg font-bold text-slate-900">
          Categories
        </h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/categories?cat=${cat}`}
              className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-blue-600 hover:text-white"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {/* Ad Placeholder */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 to-slate-900 p-6 text-center text-white shadow-lg">
        <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl"></div>
        <span className="mb-3 inline-block rounded-md bg-orange-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
          Advertisement
        </span>
        <h4 className="mb-2 font-serif text-xl font-bold">
          Global Executive Briefing
        </h4>
        <p className="mb-4 text-xs text-slate-300">
          Unlock premium analytical reports and early financial data feeds.
        </p>
        <button
          onClick={() => alert("Redirecting to partner program...")}
          className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-100"
        >
          Learn More
        </button>
      </div>
    </aside>
  );
};
