import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "../common/Logo";
import { CATEGORIES } from "../../constants/config";
import { Send, Twitter, Linkedin, Github } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 pb-12 pt-16 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-800 pb-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="inline-block w-fit rounded-xl bg-white p-3">
              <Logo />
            </div>
            <p className="pr-6 text-sm leading-relaxed text-slate-400">
              GlobalPulse delivers uncompromising international journalism,
              objective analysis, and real-time intelligence on technology,
              politics, economics, and environmental developments worldwide.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex size-9 items-center justify-center rounded-lg bg-slate-800 text-white transition-colors hover:bg-blue-600"
              >
                <Twitter className="size-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-white transition-colors hover:bg-blue-600"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-white transition-colors hover:bg-blue-600"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/categories?cat=${cat}`}
                    className="transition-colors hover:text-orange-400"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-orange-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-orange-400"
                >
                  Contact Support
                </Link>
              </li>
              <li>
                <Link
                  to="/bookmarks"
                  className="transition-colors hover:text-orange-400"
                >
                  Saved Bookmarks
                </Link>
              </li>
              <li>
                <Link
                  to="/search?filter=trending"
                  className="transition-colors hover:text-orange-400"
                >
                  Trending News
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Stay Updated
            </h4>
            <p className="mb-4 text-xs text-slate-400">
              Get daily global headlines and deep dives straight to your inbox.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscribed successfully!");
              }}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Subscribe</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} GlobalPulse News Network. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-300">
              Terms of Service
            </a>
            <a href="#" className="hover:text-slate-300">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
