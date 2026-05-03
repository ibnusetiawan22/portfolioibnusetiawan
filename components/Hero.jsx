import dynamic from "next/dynamic";

const HeroModel = dynamic(() => import("./HeroModel"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden px-6 lg:px-20" id="home">
      <div className="absolute inset-0 bg-wave opacity-50 pointer-events-none"></div>
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full relative z-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
              Hi, I&apos;m <span className="text-white">Muhammad Ibnu</span>
              <br />
              <span className="neon-text-gradient">Setiawan</span>
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant font-body max-w-xl leading-relaxed">
              I create modern, interactive web experiences using Laravel, React.js, and Three.js - blending seamless UI with interactive 3D visuals.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-xl font-label font-bold text-on-surface hover:scale-105 hover:shadow-[0_0_20px_rgba(129,236,255,0.4)] transition-all">
              View Projects
            </a>
            <a
              href="https://drive.google.com/file/d/1j-eoJxzSXHVVIRfzvPxyN8GQpdrXi9jP/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-outline-variant hover:bg-surface-container-high px-8 py-4 rounded-xl font-label font-bold text-on-surface transition-all"
            >
              Download CV
            </a>
          </div>
        </div>
        <div className="hidden lg:flex justify-center items-center">
          <div className="relative w-full max-w-lg isometric-float">
            <HeroModel modelPath="/models/hero-scene.glb" />
          </div>
        </div>
      </div>
    </section>
  );
}
