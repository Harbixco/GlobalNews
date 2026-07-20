import React, { useState } from "react";
import { Mail, Send, MapPin, Phone } from "lucide-react";

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
            Get in Touch
          </span>
          <h1 className="mb-4 font-serif text-4xl font-black text-slate-900">
            Contact Our Newsroom
          </h1>
          <p className="text-base text-slate-600">
            Have a news tip, editorial inquiry, or feedback? Send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl bg-slate-900 p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <h3 className="mb-6 font-serif text-2xl font-bold">
                Contact Information
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-slate-300">
                Our main newsroom operates 24/7 across multiple time zones.
              </p>

              <div className="flex flex-col gap-6 text-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-orange-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span>newsroom@globalpulse.news</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-orange-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <span>+1 (800) 555-PULSE</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-orange-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span>100 Global Square, Suite 400, New York, NY</span>
                </div>
              </div>
            </div>

            <div className="pt-12 text-xs text-slate-400">
              Encrypted whistleblower drop available upon request.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center py-20 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-600">
                  ✓
                </div>
                <h3 className="mb-2 font-serif text-2xl font-bold text-slate-900">
                  Message Sent Successfully
                </h3>
                <p className="text-sm text-slate-600">
                  Thank you for reaching out. Our editorial team will review
                  your message.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase text-slate-700">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-blue-600 focus:outline-none"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase text-slate-700">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-blue-600 focus:outline-none"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase text-slate-700">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-blue-600 focus:outline-none"
                    placeholder="News Tip / Editorial Feedback"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase text-slate-700">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-blue-600 focus:outline-none"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg transition-colors hover:bg-blue-700"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
