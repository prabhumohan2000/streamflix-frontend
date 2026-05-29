"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Play, X, Clock } from "lucide-react";

interface HistoryRow {
  drive_file_id: string;
  video_title: string;
  thumbnail_url: string | null;
  last_position_seconds: number;
}

const DISMISS_KEY = "sf_resume_dismissed_id";

export default function LastWatchedBanner() {
  const [history, setHistory] = useState<HistoryRow | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    fetch("/api/history")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: HistoryRow[]) => {
        if (!Array.isArray(data) || data.length === 0) return;
        const top = data[0];
        if (!top?.drive_file_id) return;
        if (typeof window !== "undefined" && localStorage.getItem(DISMISS_KEY) === top.drive_file_id) {
          return;
        }
        setHistory(top);
        setVisible(true);
      })
      .catch(() => {});
  }, []);

  if (!visible || !history) return null;

  const dismiss = () => {
    if (history?.drive_file_id) {
      localStorage.setItem(DISMISS_KEY, history.drive_file_id);
    }
    setVisible(false);
  };

  const progress = Math.min(100, Math.round((history.last_position_seconds / 1800) * 100));

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-fade-in-up max-w-sm">
      <div className="glass-panel-strong rounded-2xl overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
        <div className="flex gap-3 p-3 pr-10 relative">
          <button
            onClick={dismiss}
            className="absolute top-2 right-2 p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>

          <div className="relative w-24 aspect-video rounded-lg overflow-hidden bg-neutral-900 shrink-0">
            {history.thumbnail_url ? (
              <img
                src={history.thumbnail_url}
                alt=""
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Play size={16} className="text-white/30" />
              </div>
            )}
            <div className="absolute bottom-0 inset-x-0 h-1 bg-black/60">
              <div className="h-full bg-red-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-red-400/80 flex items-center gap-1">
              <Clock size={10} /> Continue
            </p>
            <h4 className="mt-1 text-sm font-bold text-white line-clamp-2 leading-snug">
              {history.video_title || "Untitled"}
            </h4>
            <Link
              href={`/watch/${history.drive_file_id}?name=${encodeURIComponent(history.video_title)}`}
              className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white text-black px-3 py-1.5 rounded-full hover:bg-white/90 transition-colors"
            >
              <Play size={11} fill="currentColor" /> Resume
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
