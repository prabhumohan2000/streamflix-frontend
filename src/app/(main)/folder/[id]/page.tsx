import VideoCard, { DriveItem } from "@/components/VideoCard";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import Link from "next/link";
import { ChevronLeft, FolderOpen } from "lucide-react";

async function getFolderItems(id: string) {
  const reqHeaders = await headers();
  const cookie = reqHeaders.get("cookie") || "";

  const res = await fetch(`http://localhost:8080/api/videos?parent=${id}`, {
    headers: { cookie },
    cache: "no-store",
  });

  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error("Failed to fetch folder items");

  return res.json() as Promise<DriveItem[]>;
}

export default async function FolderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ name?: string }>;
}) {
  const { id } = await params;
  const { name } = await searchParams;
  const items = await getFolderItems(id);

  const videoCount = items.filter((i) => !i.is_folder).length;
  const folderCount = items.filter((i) => i.is_folder).length;

  return (
    <div className="space-y-12 animate-fade-in-up pt-6">
      {/* Breadcrumb header */}
      <header className="space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group"
        >
          <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to library
        </Link>

        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600/20 to-red-900/20 border border-red-500/20 flex items-center justify-center shrink-0">
            <FolderOpen size={26} className="text-red-400" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-red-400/80 mb-1">
              Collection
            </p>
            <h1 className="text-3xl md:text-5xl font-black tracking-[-0.035em] truncate text-gradient-light">
              {name || "Folder"}
            </h1>
            <p className="mt-2 text-sm text-white/40">
              {folderCount > 0 && `${folderCount} ${folderCount === 1 ? "subfolder" : "subfolders"}`}
              {folderCount > 0 && videoCount > 0 && " · "}
              {videoCount > 0 && `${videoCount} ${videoCount === 1 ? "video" : "videos"}`}
              {folderCount === 0 && videoCount === 0 && "Empty"}
            </p>
          </div>
        </div>
      </header>

      {/* Grid */}
      {items.length === 0 ? (
        <div className="glass-panel p-16 text-center rounded-3xl">
          <p className="text-white/50 text-lg">This folder is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <div
              key={item.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${Math.min(i * 50, 500)}ms` }}
            >
              <VideoCard item={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
