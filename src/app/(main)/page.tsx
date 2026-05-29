import VideoCard, { DriveItem } from "@/components/VideoCard";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { Sparkles, Library } from "lucide-react";

async function getFolders() {
  const reqHeaders = await headers();
  const cookie = reqHeaders.get("cookie") || "";

  const res = await fetch("http://localhost:8080/api/videos", {
    headers: { cookie },
    cache: "no-store",
  });

  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error("Failed to fetch folders");

  return res.json() as Promise<DriveItem[]>;
}

export default async function Home() {
  const items = await getFolders();
  const heroBackdrop = items.find((i) => i.thumbnail_url)?.thumbnail_url;

  return (
    <div className="space-y-16">
      {/* === HERO === */}
      <section className="relative -mx-6 -mt-8 h-[68vh] min-h-[440px] max-h-[640px] overflow-hidden">
        {heroBackdrop && (
          <div className="absolute inset-0">
            <img
              src={heroBackdrop}
              alt=""
              className="w-full h-full object-cover animate-ken-burns scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/80 to-[#07070a]/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/90 via-transparent to-transparent" />
          </div>
        )}

        <div className="relative h-full flex flex-col justify-end pb-16 px-6 max-w-5xl mx-auto animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur w-fit mb-6">
            <Sparkles size={13} className="text-red-400" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/70">
              Curated · Ad-free · 4K
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-[-0.045em] leading-[0.95] mb-6 text-gradient-light">
            Limitless<br />Entertainment.
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed font-medium">
            A handpicked library streamed straight to you. Pick a collection below and start watching — no algorithms, no ads, just stories.
          </p>
        </div>
      </section>

      {/* === LIBRARY === */}
      <section>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-bar text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-3">
              <Library size={22} className="text-red-500" />
              Library
            </h2>
            <p className="mt-2 text-sm text-white/40 pl-5">
              {items.length} {items.length === 1 ? "collection" : "collections"} available.
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="glass-panel p-16 text-center rounded-3xl">
            <p className="text-white/50 text-lg">Nothing here yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {items.map((item, i) => (
              <div
                key={item.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${Math.min(i * 60, 600)}ms` }}
              >
                <VideoCard item={item} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
