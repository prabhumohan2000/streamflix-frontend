"use client";

import { useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { use } from "react";

export default function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "Video Player";

  useEffect(() => {
    if (!id || id === "undefined") return;

    fetch(`/api/videos/${id}/opened`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ video_title: name }),
    }).catch(console.error);

    const interval = setInterval(() => {
      fetch(`/api/videos/${id}/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ video_title: name, position_seconds: 60 }),
      }).catch(console.error);
    }, 60000);

    return () => clearInterval(interval);
  }, [id, name]);

  return (
    <div className="flex flex-col animate-fade-in-up pt-6">
      <div className="flex items-center justify-between mb-6 gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group shrink-0"
        >
          <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </Link>
        <h1 className="text-lg md:text-xl font-bold truncate text-white/90 max-w-3xl text-right">
          {name}
        </h1>
      </div>

      <div className="relative w-full aspect-video rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)] bg-black">
        <iframe
          src={`https://drive.google.com/file/d/${id}/preview`}
          className="absolute inset-0 w-full h-full border-0"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>

      <div className="mt-6 glass-panel rounded-2xl p-5 text-sm text-white/55 leading-relaxed">
        <p className="font-semibold text-white/85 mb-1">Heads up</p>
        <p>
          Drive&apos;s preview player supports <span className="text-white/80">mp4 / webm / mov / m4v</span> natively.
          Some formats (e.g. <span className="text-white/80">.mkv</span>) may not play in-browser — open the file in Drive
          to download instead.
        </p>
      </div>
    </div>
  );
}
