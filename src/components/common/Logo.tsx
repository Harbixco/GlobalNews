import React from "react";
import { Link } from "react-router-dom";
import { Globe } from "lucide-react";

export const Logo: React.FC<{ size?: "sm" | "md" | "lg" }> = ({
  size = "md",
}) => {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <Link to="/" className="group flex items-center gap-2 focus:outline-none">
      <div className="relative flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md transition-colors group-hover:bg-blue-700">
        <Globe className="size-6 animate-pulse" />
        <span className="absolute -right-1 -top-1 flex size-3">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex size-3 rounded-full bg-orange-500"></span>
        </span>
      </div>
      <div className="flex flex-col">
        <span
          className={`font-black tracking-tight text-slate-900 ${sizeClasses[size]} font-serif`}
        >
          Global<span className="text-blue-600">Pulse</span>
        </span>
        <span className="-mt-1 font-sans text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          News & Insights
        </span>
      </div>
    </Link>
  );
};
