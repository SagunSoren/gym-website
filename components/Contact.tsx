"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", goal: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    alert(`Thanks ${form.name}! We'll be in touch soon.`);
    setForm({ name: "", email: "", phone: "", goal: "" });
  };

  return (
    <section id="contact" className="relative bg-black py-28 px-6 overflow-hidden">
      {/* BG text watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[20vw] font-black text-white/[0.02] uppercase tracking-tighter whitespace-nowrap">
          JOIN US
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-px bg-[#E8FF00]" />
              <span className="text-[#E8FF00] text-xs font-bold uppercase tracking-[0.3em]">
                Get Started Today
              </span>
            </div>
            <h2 className="text-5xl font-black text-white leading-tight tracking-tighter uppercase mb-6">
              Your First{" "}
              <span className="text-[#E8FF00]">Step</span>{" "}
              Starts Here
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-10">
              Claim your free 7-day trial. No credit card. No commitment. Just show up and we'll take care of the rest.
            </p>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                { icon: "📍", label: "Location", value: "42 Fitness Street, Mumbai 400001" },
                { icon: "📞", label: "Phone", value: "+91 98765 43210" },
                { icon: "⏰", label: "Hours", value: "Open 24/7 — 365 days" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <span className="text-xl">{c.icon}</span>
                  <div>
                    <div className="text-zinc-500 text-xs uppercase tracking-widest">{c.label}</div>
                    <div className="text-white text-sm mt-0.5">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-zinc-950 p-10 border border-white/5">
            <h3 className="text-white font-black text-2xl uppercase tracking-tight mb-8">
              Claim Free Trial
            </h3>
            <div className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-black border border-white/10 text-white placeholder-zinc-600 px-4 py-3.5 text-sm focus:outline-none focus:border-[#E8FF00] transition-colors"
              />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                type="email"
                className="w-full bg-black border border-white/10 text-white placeholder-zinc-600 px-4 py-3.5 text-sm focus:outline-none focus:border-[#E8FF00] transition-colors"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                type="tel"
                className="w-full bg-black border border-white/10 text-white placeholder-zinc-600 px-4 py-3.5 text-sm focus:outline-none focus:border-[#E8FF00] transition-colors"
              />
              <select
                name="goal"
                value={form.goal}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 text-white px-4 py-3.5 text-sm focus:outline-none focus:border-[#E8FF00] transition-colors appearance-none"
              >
                <option value="" disabled>
                  What's your main goal?
                </option>
                <option value="lose-weight">Lose Weight</option>
                <option value="build-muscle">Build Muscle</option>
                <option value="improve-fitness">Improve Fitness</option>
                <option value="stress-relief">Stress Relief</option>
                <option value="sport-performance">Sport Performance</option>
              </select>

              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-[#E8FF00] text-black font-bold uppercase tracking-widest text-sm hover:bg-yellow-300 transition-colors mt-2"
              >
                Start My Free Trial →
              </button>
              <p className="text-zinc-600 text-xs text-center">
                No credit card required. Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
