const features = [
  {
    icon: "⚡",
    title: "High-Intensity Training",
    desc: "Burn more calories in less time with science-backed HIIT and functional fitness programs.",
  },
  {
    icon: "🏋️",
    title: "Strength & Conditioning",
    desc: "From beginner lifts to elite powerlifting — we have the equipment and expertise.",
  },
  {
    icon: "🥗",
    title: "Nutrition Coaching",
    desc: "Personalized meal plans and macros tuned to your body composition goals.",
  },
  {
    icon: "🧘",
    title: "Recovery & Mobility",
    desc: "Dedicated recovery zones with sauna, cold plunge, and guided stretching classes.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-zinc-950 py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: Image collage */}
          <div className="relative">
            <div
              className="w-full aspect-square bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80')",
              }}
            />
            {/* Floating badge */}
            <div className="absolute xl:-bottom-6 xl:-right-6 max-xl:-bottom-6 bg-[#E8FF00] text-black p-6 w-40 h-40 flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-black leading-none">10+</span>
              <span className="text-xs font-bold uppercase tracking-widest mt-1">Years of Excellence</span>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-px bg-[#E8FF00]" />
              <span className="text-[#E8FF00] text-xs font-bold uppercase tracking-[0.3em]">
                About IronForge
              </span>
            </div>
            <h2 className="text-5xl font-black text-white leading-tight tracking-tighter uppercase mb-6">
              We Don't Just Train.{" "}
              <span className="text-[#E8FF00]">We Transform.</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              IronForge isn't your average gym. We're a community of driven individuals who refuse to settle — athletes, beginners, and everyone in between pushing past what they thought was possible.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-10">
              With 20,000 sq ft of cutting-edge equipment, certified coaches in every discipline, and a culture built on accountability and results, this is where transformations actually happen.
            </p>
            <div className="flex gap-10">
              {[
                { value: "2500+", label: "Active Members" },
                { value: "98%", label: "Goal Achievement" },
                { value: "50+", label: "Weekly Classes" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-black text-[#E8FF00]">{s.value}</div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-zinc-950 p-8 hover:bg-zinc-900 transition-colors group"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-3 uppercase tracking-tight group-hover:text-[#E8FF00] transition-colors">
                {f.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
