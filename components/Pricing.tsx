"use client";

import { useState } from "react";

const plans = [
  {
    name: "Starter",
    monthly: 1500,
    annual: 1000,
    desc: "Perfect for beginners building a habit",
    features: [
      "Access to gym floor (6am–10pm)",
      "2 group classes/week",
      "Basic fitness assessment",
      "Locker room access",
      "Mobile app access",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    monthly: 4000,
    annual: 3500,
    desc: "Most popular. Maximum results.",
    features: [
      "24/7 gym access",
      "Unlimited group classes",
      "Monthly 1-on-1 coaching session",
      "Nutrition tracking app",
      "Guest passes (2/month)",
      "Recovery zone access",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Elite",
    monthly: 5000,
    annual: 4000,
    desc: "For athletes who want it all",
    features: [
      "Everything in Pro",
      "Weekly personal training (4 sessions)",
      "Customized meal plan",
      "Body composition analysis",
      "Priority class booking",
      "Unlimited guest passes",
    ],
    cta: "Go Elite",
    highlight: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="bg-black py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-10 h-px bg-[#E8FF00]" />
            <span className="text-[#E8FF00] text-xs font-bold uppercase tracking-[0.3em]">
              Flexible Plans
            </span>
            <div className="w-10 h-px bg-[#E8FF00]" />
          </div>
          <h2 className="text-5xl font-black text-white leading-tight tracking-tighter uppercase">
            Membership <span className="text-[#E8FF00]">Pricing</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-lg mx-auto leading-relaxed">
            No hidden fees. No BS. Just transparent pricing for real results.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-bold uppercase tracking-widest ${!annual ? "text-white" : "text-zinc-500"}`}>
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-14 h-7 rounded-full transition-colors ${annual ? "bg-[#E8FF00]" : "bg-zinc-700"}`}
            >
              <div
                className={`absolute top-1 w-5 h-5 rounded-full bg-black transition-transform ${
                  annual ? "translate-x-8" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm font-bold uppercase tracking-widest ${annual ? "text-white" : "text-zinc-500"}`}>
              Annual{" "}
              <span className="text-[#E8FF00] text-xs">Save 35%</span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-px bg-white/5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 ${
                plan.highlight
                  ? "bg-[#E8FF00] text-black"
                  : "bg-zinc-950 text-white"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-[#E8FF00] text-xs font-bold uppercase tracking-widest">
                  Best Value
                </div>
              )}

              <div className={`text-xs font-bold uppercase tracking-[0.3em] mb-2 ${plan.highlight ? "text-black/60" : "text-zinc-500"}`}>
                {plan.name}
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-5xl font-black">
                ₹{annual ? plan.annual : plan.monthly}
                </span>
                <span className={`text-sm mb-2 ${plan.highlight ? "text-black/60" : "text-zinc-500"}`}>/mo</span>
              </div>
              <p className={`text-sm mb-8 ${plan.highlight ? "text-black/70" : "text-zinc-400"}`}>
                {plan.desc}
              </p>

              <ul className="space-y-3 mb-10">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className={`mt-0.5 font-bold ${plan.highlight ? "text-black" : "text-[#E8FF00]"}`}>✓</span>
                    <span className={plan.highlight ? "text-black/80" : "text-zinc-400"}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 font-bold uppercase tracking-widest text-sm transition-all ${
                  plan.highlight
                    ? "bg-black text-[#E8FF00] hover:bg-zinc-900"
                    : "border border-white/20 text-white hover:border-[#E8FF00] hover:text-[#E8FF00]"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
