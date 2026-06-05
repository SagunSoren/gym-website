const testimonials = [
  {
    name: "Raj Kapoor",
    result: "Lost 18kg in 5 months",
    text: "I'd tried 3 other gyms before IronForge. The difference isn't just the equipment — it's the coaches actually pushing you and the community keeping you accountable.",
    avatar: "RK",
    program: "HIIT Inferno",
  },
  {
    name: "Sarah Mitchell",
    result: "Gained 8kg of muscle",
    text: "As a woman who was nervous about the weight room, the team made me feel so welcomed. Now I'm deadlifting more than I ever thought possible. Life changing.",
    avatar: "SM",
    program: "Strength & Power",
  },
  {
    name: "Arjun Mehta",
    result: "First marathon at 42",
    text: "The personalized coaching in the Elite plan is worth every rupee. My trainer built a program around my work schedule and goals. I ran my first marathon this year.",
    avatar: "AM",
    program: "Elite Training",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-zinc-950 py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-16">
          <div className="w-10 h-px bg-[#E8FF00]" />
          <span className="text-[#E8FF00] text-xs font-bold uppercase tracking-[0.3em]">
            Real Results
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <h2 className="text-5xl font-black text-white leading-tight tracking-tighter uppercase xl:sticky top-28">
            Members Who <br />
            <span className="text-[#E8FF00]">Changed</span> <br />
            Their Lives
          </h2>

          <div className="space-y-px bg-white/5">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-zinc-950 p-8 hover:bg-zinc-900 transition-colors group">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#E8FF00] text-sm">★</span>
                  ))}
                </div>

                <p className="text-zinc-300 leading-relaxed mb-6 text-lg">"{t.text}"</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-[#E8FF00] text-black font-black text-sm flex items-center justify-center">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">{t.name}</div>
                      <div className="text-zinc-500 text-xs uppercase tracking-widest mt-0.5">{t.program}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#E8FF00] font-black text-sm">{t.result}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
