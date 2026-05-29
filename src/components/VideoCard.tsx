import Link from "next/link";
import { Play, Folder as FolderIcon, ChevronRight } from "lucide-react";

export interface DriveItem {
  id: string;
  name: string;
  mime_type: string;
  is_folder: boolean;
  thumbnail_url: string;
  web_view_link: string;
  created_time: string;
}

export default function VideoCard({ item }: { item: DriveItem }) {
  const isFolder = item.is_folder;
  const href = isFolder
    ? `/folder/${item.id}?name=${encodeURIComponent(item.name)}`
    : `/watch/${item.id}?name=${encodeURIComponent(item.name)}`;

  return (
    <Link
      href={href}
      className="group relative block rounded-2xl overflow-hidden hover-lift bg-white/[0.02] border border-white/[0.06]"
    >
      {/* Thumbnail */}
      <div className="aspect-[16/10] relative overflow-hidden bg-gradient-to-br from-neutral-900 to-neutral-950">
        {item.thumbnail_url ? (
          <img
            src={item.thumbnail_url}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            {isFolder ? (
              <FolderIcon size={40} strokeWidth={1.2} className="text-white/15" />
            ) : (
              <Play size={40} strokeWidth={1.2} className="text-white/15" />
            )}
          </div>
        )}

        {/* Top gradient — subtle */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
        {/* Bottom gradient — heavy for legibility */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          {isFolder ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] bg-white/10 backdrop-blur-md border border-white/15 text-white/90">
              <FolderIcon size={10} /> Collection
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] bg-red-600/85 backdrop-blur-md border border-red-400/30 text-white">
              <Play size={10} fill="currentColor" /> Video
            </span>
          )}
        </div>

        {/* Hover play button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500">
            <div className="bg-white text-black rounded-full p-5 shadow-[0_0_40px_rgba(255,255,255,0.4)]">
              {isFolder ? (
                <ChevronRight size={26} strokeWidth={2.5} />
              ) : (
                <Play size={26} fill="currentColor" />
              )}
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-[15px] leading-tight line-clamp-2 mb-1">
            {item.name}
          </h3>
          {item.created_time && !isFolder && (
            <p className="text-white/45 text-[11px] font-medium">
              {new Date(item.created_time).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
              })}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
