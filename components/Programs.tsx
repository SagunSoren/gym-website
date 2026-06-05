const programs = [
  {
    title: "Strength & Power",
    category: "Weightlifting",
    duration: "60 min",
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600&q=80",
    tag: "Most Popular",
  },
  {
    title: "HIIT Inferno",
    category: "Cardio",
    duration: "45 min",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&q=80",
    tag: "Fat Burner",
  },
  {
    title: "Yoga & Mobility",
    category: "Flexibility",
    duration: "60 min",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80",
    tag: "Recovery",
  },
  {
    title: "MMA Fundamentals",
    category: "Combat",
    duration: "90 min",
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
    tag: "New",
  },
  {
    title: "CrossFit WOD",
    category: "Functional",
    duration: "60 min",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80",
    tag: "Intense",
  },
  {
    title: "Spin Cycling",
    category: "Cardio",
    duration: "45 min",
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=600&q=80",
    tag: "High Energy",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-black py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-px bg-[#E8FF00]" />
              <span className="text-[#E8FF00] text-xs font-bold uppercase tracking-[0.3em]">
                What We Offer
              </span>
            </div>
            <h2 className="text-5xl font-black text-white leading-tight tracking-tighter uppercase">
              Our Training <br />
              <span className="text-[#E8FF00]">Programs</span>
            </h2>
          </div>
          <p className="text-zinc-400 max-w-sm leading-relaxed">
            50+ weekly classes designed for every fitness level. Find your perfect program and let's get to work.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {programs.map((p) => (
            <div key={p.title} className="group relative bg-black overflow-hidden cursor-pointer">
              {/* Image */}
              <div
                className="aspect-[4/3] bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${p.image}')` }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Tag */}
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#E8FF00] text-black text-xs font-bold uppercase tracking-widest">
                {p.tag}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-zinc-400 text-xs uppercase tracking-widest">{p.category}</span>
                  <span className="text-zinc-700">·</span>
                  <span className="text-zinc-400 text-xs uppercase tracking-widest">{p.duration}</span>
                </div>
                <h3 className="text-white font-black text-xl uppercase tracking-tight mb-1">{p.title}</h3>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-zinc-500 uppercase tracking-widest">{p.level}</span>
                  <span className="text-[#E8FF00] text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 duration-300">
                    Learn More →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
