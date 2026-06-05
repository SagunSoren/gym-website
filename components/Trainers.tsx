const trainers = [
  {
    name: "Marcus Cole",
    role: "Strength & Powerlifting",
    exp: "12 Years",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80",
    socials: ["@marcuscole"],
  },
  {
    name: "Priya Sharma",
    role: "HIIT & Functional Fitness",
    exp: "8 Years",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80",
    socials: ["@priyafitness"],
  },
  {
    name: "Jake Rivera",
    role: "MMA & Combat Sports",
    exp: "10 Years",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80",
    socials: ["@jakemma"],
  },
  {
    name: "Aisha Patel",
    role: "Yoga & Recovery",
    exp: "6 Years",
    image: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=400&q=80",
    socials: ["@aishaflow"],
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="bg-zinc-950 py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-10 h-px bg-[#E8FF00]" />
            <span className="text-[#E8FF00] text-xs font-bold uppercase tracking-[0.3em]">
              Meet the Team
            </span>
            <div className="w-10 h-px bg-[#E8FF00]" />
          </div>
          <h2 className="text-5xl font-black text-white leading-tight tracking-tighter uppercase">
            Expert <span className="text-[#E8FF00]">Trainers</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto leading-relaxed">
            Our coaches aren't just certified — they're obsessed with your results. Every one of them has walked the path you're on.
          </p>
        </div>

        {/* Trainers grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {trainers.map((t) => (
            <div key={t.name} className="group bg-zinc-950 overflow-hidden cursor-pointer">
              {/* Photo */}
              <div className="relative overflow-hidden aspect-[3/4]">
                <div
                  className="w-full h-full bg-cover bg-center bg-top transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${t.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#E8FF00]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Info */}
              <div className="p-6 border-t border-white/5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-white font-black text-lg uppercase tracking-tight">{t.name}</h3>
                    <p className="text-zinc-400 text-sm mt-0.5">{t.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[#E8FF00] font-black text-lg">{t.exp}</div>
                    <div className="text-zinc-600 text-xs uppercase tracking-wider">Exp.</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="text-zinc-500 text-xs">{t.socials[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
