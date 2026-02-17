"use client";

import { useEffect, useState } from "react";
import { Starfield } from "@/components/background/Starfield";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { LegalDocResponse } from "@/services/legalService";

interface LegalContentLayoutProps {
  title: string;
  fetchContent: () => Promise<LegalDocResponse>;
}

export function LegalContentLayout({ title, fetchContent }: LegalContentLayoutProps) {
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const loadContent = async () => {
      try {
        const data = await fetchContent();
        // Fallback if the API returns content in a different field or structured differently
        setContent(data.content || "Content not available.");
      } catch (err) {
        console.error(`Failed to load content for ${title}`, err);
        setError("Failed to load content. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    loadContent();
  }, [fetchContent, title]);

  return (
    <div className="min-h-screen bg-zinc-950 relative overflow-hidden">
      <Starfield />
      <Navbar />

      <main className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 italic">
              {title}
            </h1>
            <div className="h-1 w-24 bg-gold-gradient mx-auto rounded-full"></div>
          </div>

          {/* Content Area */}
          <div className="ultra-glass rounded-[2rem] p-8 md:p-12 border border-white/5 relative overflow-hidden">
             {/* Background glow */}
             <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10">
              {isLoading ? (
                <div className="flex justify-center items-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
              ) : error ? (
                <div className="text-red-400 text-center py-10 bg-red-500/10 rounded-xl border border-red-500/20">
                  {error}
                </div>
              ) : (
                <div
                  className="prose prose-invert prose-lg max-w-none text-slate-300 prose-headings:font-display prose-headings:text-white prose-a:text-primary hover:prose-a:text-white prose-strong:text-white"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
