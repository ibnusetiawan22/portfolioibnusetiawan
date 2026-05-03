import { skills } from "@/lib/siteData";

export default function Skills() {
  return (
    <section className="py-24 px-6 lg:px-20" id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Skills</h2>
          <p className="text-on-surface-variant font-body text-lg">Technologies I use to bring ideas to life</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill) => (
            <div key={skill.name} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-all group">
              <div className="w-16 h-16 rounded-xl bg-surface-container-high flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-primary">{skill.icon}</span>
              </div>
              <span className="font-label font-bold text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
