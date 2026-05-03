import { navLinks } from "@/lib/siteData";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-surface/60 backdrop-blur-xl dark:bg-slate-950/60 shadow-[0_0_20px_rgba(129,236,255,0.05)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
        <a className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-['Space_Grotesk'] tracking-tight" href="#">
          Muhammad Ibnu Setiawan
        </a>
        <nav className="hidden md:flex items-center gap-8 font-['Space_Grotesk'] tracking-tight">
          {navLinks.map((link) => (
            <a key={link.label} className={link.className} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button className="bg-gradient-to-r from-primary to-secondary px-6 py-2.5 rounded-lg font-label font-bold text-on-surface hover:scale-105 hover:shadow-[0_0_15px_rgba(129,236,255,0.3)] transition-all scale-95 active:scale-90 duration-200">
          Hire Me
        </button>
      </div>
    </header>
  );
}
