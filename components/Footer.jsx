import { footerLinks } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-slate-800/50 bg-slate-950">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6 gap-6">
        
        {/* Copyright */}
        <p className="font-['Inter'] text-sm tracking-wide text-slate-500">
          © {new Date().getFullYear()} Muhammad Ibnu Setiawan.
        </p>

        {/* Social Links */}
        <div className="flex gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-400 transition-all duration-300 font-['Inter'] text-sm tracking-wide hover:scale-105"
            >
              {link.label}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}