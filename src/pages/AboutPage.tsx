import React from "react";
import { Globe, ShieldCheck, Users } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
            About GlobalPulse
          </span>
          <h1 className="mb-6 font-serif text-4xl font-black text-slate-900 sm:text-5xl">
            Uncompromising Journalism for a Connected World
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            GlobalPulse is an independent international news network delivering
            rigorous reporting, investigative depth, and real-time analysis
            across geopolitics, technology, economics, and science.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Globe className="h-7 w-7" />
            </div>
            <h3 className="mb-3 font-serif text-xl font-bold text-slate-900">
              Global Reach
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Correspondents stationed in key financial and political capitals
              around the globe.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h3 className="mb-3 font-serif text-xl font-bold text-slate-900">
              Editorial Integrity
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Strict adherence to objective fact-checking, editorial ethics, and
              multi-source verification.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Users className="h-7 w-7" />
            </div>
            <h3 className="mb-3 font-serif text-xl font-bold text-slate-900">
              Community First
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Engaged discourse through interactive reader discussions and
              expert commentary.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
