import React from "react";
import { Link } from "react-router-dom";
import { DUMMY_ARTICLES } from "../data/dummyData";
import { NewsCard } from "../components/news/NewsCard";
import { Sidebar } from "../components/layout/Sidebar";
import { ArrowRight, Sparkles, TrendingUp, Award } from "lucide-react";

export const Home: React.FC = () => {
  const featuredArticle =
    DUMMY_ARTICLES.find((a) => a.isFeatured) || DUMMY_ARTICLES[0];
  const editorPicks = DUMMY_ARTICLES.filter((a) => a.isEditorPick);
  const latestArticles = DUMMY_ARTICLES.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-16 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] opacity-10 [background-size:16px_16px]"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-500/30 bg-blue-600/30 px-3 py-1">
                <Sparkles className="h-4 w-4 text-orange-400" />
                <span className="text-xs font-semibold tracking-wide text-orange-300">
                  Breaking Global Coverage
                </span>
              </div>
              <h1 className="font-serif text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {featuredArticle.title}
              </h1>
              <p className="line-clamp-2 max-w-2xl text-base text-slate-300 sm:text-lg">
                {featuredArticle.excerpt}
              </p>
              <div className="flex items-center gap-4 pt-2">
                <Link
                  to={`/news/${featuredArticle.id}`}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-700"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex items-center gap-3">
                  <img
                    src={featuredArticle.author.avatar}
                    alt={featuredArticle.author.name}
                    className="h-10 w-10 rounded-full border-2 border-blue-500 object-cover"
                  />
                  <div className="flex flex-col text-xs">
                    <span className="font-bold text-white">
                      {featuredArticle.author.name}
                    </span>
                    <span className="text-slate-400">
                      {featuredArticle.publishedAt}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:aspect-4/3 group relative aspect-video overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={featuredArticle.imageUrl}
                  alt={featuredArticle.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-6">
                  <span className="rounded-lg bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                    {featuredArticle.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar Layout */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Feed */}
          <div className="flex flex-col gap-12 lg:col-span-8">
            {/* Latest News Grid */}
            <div>
              <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-slate-900">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                  Latest News
                </h2>
                <Link
                  to="/search"
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  View All →
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {latestArticles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            {/* Editors' Picks */}
            <div>
              <div className="mb-8 flex items-center gap-2 border-b border-slate-200 pb-3">
                <Award className="h-6 w-6 text-orange-500" />
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  Editors' Picks
                </h2>
              </div>

              <div className="flex flex-col gap-6">
                {editorPicks.map((article) => (
                  <div
                    key={article.id}
                    className="group flex flex-col items-center gap-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-md sm:flex-row"
                  >
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="h-32 w-full rounded-xl object-cover transition-transform group-hover:scale-105 sm:w-48"
                    />
                    <div className="flex flex-1 flex-col">
                      <span className="mb-1 text-xs font-bold uppercase tracking-wider text-orange-500">
                        {article.category}
                      </span>
                      <Link to={`/news/${article.id}`}>
                        <h3 className="mb-2 font-serif text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                          {article.title}
                        </h3>
                      </Link>
                      <p className="mb-4 line-clamp-2 text-sm text-slate-600">
                        {article.excerpt}
                      </p>
                      <span className="text-xs text-slate-400">
                        {article.publishedAt} • {article.readTime}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
};
