import Link from "next/link";

const footerLinks = {
  Programs: ["Strength & Power", "HIIT Inferno", "Yoga & Mobility", "MMA Fundamentals", "CrossFit WOD"],
  Company: ["About Us", "Trainers", "Careers", "Blog", "Press"],
  Support: ["FAQ", "Contact Us", "Membership", "Privacy Policy", "Terms of Service"],
};

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-20 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-black tracking-tighter text-white mb-4">
              IRON<span className="text-[#E8FF00]">FORGE</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs mb-6">
              Where limits are broken and legends are built. Join the community that refuses to settle.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {["IG", "TW", "YT", "FB"].map((s) => (
                <div
                  key={s}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-zinc-500 hover:border-[#E8FF00] hover:text-[#E8FF00] transition-colors cursor-pointer text-xs font-bold"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <div className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-5">{heading}</div>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-zinc-500 text-sm hover:text-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs">
            © {new Date().getFullYear()} IronForge Gym. All rights reserved.
          </p>
          <p className="text-zinc-600 text-xs">
            Built with ❤️ for those who never quit.
          </p>
        </div>
      </div>
    </footer>
  );
}
