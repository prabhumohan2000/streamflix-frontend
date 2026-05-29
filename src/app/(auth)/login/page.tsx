import { Film, Sparkles } from "lucide-react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const reqHeaders = await headers();
  const cookie = reqHeaders.get("cookie") || "";

  const res = await fetch("http://localhost:8080/api/user/me", {
    headers: { cookie },
    cache: "no-store",
  });
  if (res.ok) redirect("/");

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#07070a] px-6">
      {/* Ambient glow */}
      <div className="absolute top-[-25%] left-[-15%] w-[55%] h-[55%] bg-red-600/25 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-25%] right-[-15%] w-[55%] h-[55%] bg-red-900/25 rounded-full blur-[140px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-purple-900/10 rounded-full blur-[100px]" />

      <div className="glass-panel-strong w-full max-w-md p-10 rounded-3xl relative z-10 animate-fade-in-up text-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)]">
        {/* Brand */}
        <div className="flex items-center justify-center gap-2.5 mb-10">
          <div className="relative">
            <Film className="text-red-500" size={28} />
            <div className="absolute inset-0 bg-red-500/40 blur-xl" />
          </div>
          <span className="text-2xl font-black tracking-[-0.04em]">
            <span className="text-gradient-light">Stream</span>
            <span className="text-gradient-red">Flix</span>
          </span>
        </div>

        {/* Pitch */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur mb-6">
          <Sparkles size={12} className="text-red-400" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/70">
            Members only
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-black tracking-[-0.035em] leading-tight mb-3 text-gradient-light">
          Welcome back.
        </h1>
        <p className="text-white/50 mb-10 text-sm leading-relaxed">
          Sign in with your Microsoft account to continue.
        </p>

        <Link
          href="/auth/microsoft"
          className="w-full bg-white hover:bg-white/95 text-black font-semibold py-3.5 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group shadow-[0_10px_30px_-10px_rgba(255,255,255,0.3)]"
        >
          <svg className="w-5 h-5" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0H0v10h10V0z" fill="#f25022" />
            <path d="M21 0H11v10h10V0z" fill="#7fba00" />
            <path d="M10 11H0v10h10V11z" fill="#00a4ef" />
            <path d="M21 11H11v10h10V11z" fill="#ffb900" />
          </svg>
          Continue with Microsoft
        </Link>

        <p className="mt-8 text-[11px] text-white/35 leading-relaxed">
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
