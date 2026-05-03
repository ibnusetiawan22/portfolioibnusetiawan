import { workExperiences } from "@/lib/siteData";

const accentClasses = {
  primary: {
    dot: "bg-primary neon-glow-primary",
    text: "text-primary",
    icon: "text-primary",
  },
  secondary: {
    dot: "bg-secondary",
    text: "text-secondary",
    icon: "text-secondary",
  },
};

export default function WorkExperience() {
  return (
    <section className="py-24 px-6 lg:px-20 bg-surface-container-low" id="work">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 space-y-2">
          <p className="font-label text-primary tracking-[0.2em] uppercase text-sm font-bold">WHAT I HAVE DONE SO FAR</p>
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Work Experience</h2>
        </div>
        <div className="relative border-l border-outline-variant/30 ml-4 md:ml-8 space-y-12">
          {workExperiences.map((item) => {
            const accent = accentClasses[item.accent];

            return (
              <div key={item.title} className="relative pl-12 group">
                <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full ${accent.dot} ring-4 ring-background`}></div>
                <div className="glass-card p-8 rounded-2xl hover:translate-x-2 transition-transform duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <div>
                      <h3 className="text-2xl font-headline font-bold text-white">{item.title}</h3>
                      <p className={`${accent.text} font-label`}>{item.company}</p>
                    </div>
                    <div className="bg-surface-container-highest px-4 py-1 rounded-full border border-outline-variant/30 text-sm font-label">{item.location}</div>
                  </div>
                  <ul className="space-y-3 text-on-surface-variant font-body">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className={`material-symbols-outlined ${accent.icon} text-sm mt-1`}>arrow_forward</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
