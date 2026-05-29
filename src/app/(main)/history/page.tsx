import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Play, CheckCircle2, Clock, History as HistoryIcon } from "lucide-react";
import Link from "next/link";

interface WatchHistoryRow {
  id: string;
  drive_file_id: string;
  video_title: string;
  thumbnail_url: string | null;
  watch_count: number;
  last_watched_at: string;
  last_position_seconds: number;
  completed: boolean;
}

async function getHistory() {
  const reqHeaders = await headers();
  const cookie = reqHeaders.get("cookie") || "";

  const res = await fetch("http://localhost:8080/api/history", {
    headers: { cookie },
    cache: "no-store",
  });

  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error("Failed to fetch history");

  return res.json() as Promise<WatchHistoryRow[]>;
}

function relativeTime(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(iso).toLocaleDateString();
}

export default async function HistoryPage() {
  const history = await getHistory();

  return (
    <div className="space-y-10 animate-fade-in-up pt-6">
      <header>
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-red-400/80 mb-2 flex items-center gap-2">
          <HistoryIcon size={12} /> Activity
        </p>
        <h1 className="text-4xl md:text-5xl font-black tracking-[-0.035em] text-gradient-light">
          Watch history
        </h1>
        <p className="mt-3 text-white/45">Pick up right where you left off.</p>
      </header>

      {history.length === 0 ? (
        <div className="glass-panel p-16 text-center rounded-3xl">
          <Clock size={32} className="text-white/20 mx-auto mb-4" />
          <p className="text-white/50 text-lg">No watch history yet.</p>
          <Link
            href="/"
            className="inline-block mt-6 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-sm font-semibold transition-colors"
          >
            Browse library
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((h, i) => {
            const progress = h.completed
              ? 100
              : Math.min(100, Math.round((h.last_position_seconds / 1800) * 100));
            return (
              <Link
                key={h.id}
                href={`/watch/${h.drive_file_id}?name=${encodeURIComponent(h.video_title)}`}
                className="group flex items-center gap-5 p-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.12] transition-all animate-fade-in-up"
                style={{ animationDelay: `${Math.min(i * 50, 500)}ms` }}
              >
                {/* Thumb */}
                <div className="relative w-44 aspect-video shrink-0 rounded-xl overflow-hidden bg-neutral-900">
                  {h.thumbnail_url ? (
                    <img
                      src={h.thumbnail_url}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Play size={20} className="text-white/20" />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                    <Play size={28} className="text-white" fill="currentColor" />
                  </div>
                  {/* Progress */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/60">
                    <div
                      className="h-full bg-gradient-to-r from-red-500 to-red-600"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Meta */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate text-[15px]">
                    {h.video_title}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-3 text-[12px] text-white/45">
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {relativeTime(h.last_watched_at)}
                    </span>
                    <span>·</span>
                    <span>
                      {h.watch_count} {h.watch_count === 1 ? "view" : "views"}
                    </span>
                  </div>
                </div>

                {/* Status */}
                <div className="shrink-0 pr-4">
                  {h.completed ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-green-500/15 text-green-400 border border-green-500/25">
                      <CheckCircle2 size={12} /> Completed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/[0.06] text-white/70 border border-white/10">
                      Resume
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
