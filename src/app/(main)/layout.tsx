import Link from "next/link";
import { LogOut, History, Home, Film } from "lucide-react";
import LastWatchedBanner from "./LastWatchedBanner";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-black/40 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <Film className="text-red-500 transition-transform duration-500 group-hover:rotate-12" size={22} />
              <div className="absolute inset-0 bg-red-500/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-[1.35rem] font-black tracking-[-0.04em] text-gradient-light">
              Stream<span className="text-gradient-red">Flix</span>
            </span>
          </Link>

          <div className="flex items-center gap-1">
            <NavLink href="/" icon={<Home size={15} />}>Home</NavLink>
            <NavLink href="/history" icon={<History size={15} />}>History</NavLink>
            <form action="/logout" method="POST" className="m-0 ml-2">
              <button
                type="submit"
                className="px-4 py-2 rounded-full text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/[0.06] transition-all flex items-center gap-2 cursor-pointer"
              >
                <LogOut size={15} /> Logout
              </button>
            </form>
          </div>
        </div>
      </nav>

      <LastWatchedBanner />

      <main className="flex-1 mt-16 px-6 max-w-7xl mx-auto w-full pb-24">
        {children}
      </main>

      <footer className="border-t border-white/[0.04] py-8 text-center text-xs text-white/30">
        <p>StreamFlix · Curated for limitless entertainment.</p>
      </footer>
    </div>
  );
}

function NavLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-4 py-2 rounded-full text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/[0.06] transition-all flex items-center gap-2"
    >
      {icon}
      {children}
    </Link>
  );
}
