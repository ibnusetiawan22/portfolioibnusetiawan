import Image from "next/image";
import { projectFilters, projects } from "@/lib/siteData";

export default function Projects() {
  return (
    <section className="py-24 px-6 lg:px-20 bg-surface-container-low" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Featured Projects</h2>
            <p className="text-on-surface-variant font-body">Crafting digital solutions with precision</p>
          </div>
          <div className="flex gap-2 p-1 bg-surface-container-high rounded-xl">
            {projectFilters.map((filter, index) => (
              <button
                key={filter}
                className={`px-6 py-2 rounded-lg font-label text-sm font-bold ${
                  index === 0
                    ? "bg-primary text-on-primary-container"
                    : "text-on-surface-variant hover:text-white transition-colors"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="glass-card rounded-3xl overflow-hidden group">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  alt={project.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  src={project.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60"></div>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag.label} className={`text-[10px] font-label font-bold uppercase tracking-widest px-3 py-1 rounded-full ${tag.className}`}>
                      {tag.label}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-headline font-bold">{project.title}</h3>
                <p className="text-on-surface-variant text-sm line-clamp-2">{project.description}</p>
                <a className="inline-flex items-center gap-2 text-primary font-label font-bold hover:gap-4 transition-all" href="#">
                  View Case Study <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
