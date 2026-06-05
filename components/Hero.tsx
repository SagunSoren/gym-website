"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-black"
    >
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80')",
        }}
      />
      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

      {/* Diagonal accent bar */}
      <div className="absolute top-0 right-0 w-1 h-full bg-[#E8FF00] opacity-70" />

      {/* Stats strip top-right */}
      <div className="absolute top-32 right-10 hidden lg:flex flex-col items-end gap-6">
        {[
          { value: "2500+", label: "Members" },
          { value: "50+", label: "Programs" },
          { value: "15+", label: "Expert Trainers" },
        ].map((s) => (
          <div key={s.label} className="text-right">
            <div className="text-3xl font-black text-[#E8FF00]">{s.value}</div>
            <div className="text-xs text-zinc-400 uppercase tracking-widest">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-px bg-[#E8FF00]" />
          <span className="text-[#E8FF00] text-xs font-bold uppercase tracking-[0.3em]">
            No Limits. No Excuses.
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tighter text-white mb-2 uppercase">
          PUSH YOUR
        </h1>
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tighter uppercase">
          <span className="text-transparent" style={{ WebkitTextStroke: "2px #E8FF00" }}>
            LIMITS
          </span>
        </h1>

        <p className="mt-8 max-w-lg text-zinc-400 text-lg leading-relaxed">
          Transform your body and mind with elite-level training, world-class facilities, and coaches who actually give a damn about your goals.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="#pricing"
            className="group px-8 py-4 bg-[#E8FF00] text-black font-bold uppercase tracking-widest text-sm hover:bg-white transition-all duration-200"
          >
            Start Free Trial
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <Link
            href="#programs"
            className="px-8 py-4 border border-white/30 text-white font-bold uppercase tracking-widest text-sm hover:border-white hover:bg-white/5 transition-all duration-200"
          >
            View Programs
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-12 bg-gradient-to-b from-[#E8FF00] to-transparent" />
      </div>
    </section>
  );
}
