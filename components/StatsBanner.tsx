export default function StatsBanner() {
  const items = [
    "💪 World-Class Equipment",
    "🔥 HIIT & Strength Training",
    "🏆 Award-Winning Coaches",
    "⚡ Open 24/7",
    "🥗 Nutrition Coaching",
    "🧘 Recovery & Mobility",
    "💪 World-Class Equipment",
    "🔥 HIIT & Strength Training",
    "🏆 Award-Winning Coaches",
    "⚡ Open 24/7",
  ];

  return (
    <div className="bg-[#E8FF00] py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="text-black text-sm font-bold uppercase tracking-widest mx-8">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
