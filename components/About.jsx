"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { certificates, socialLinks } from "@/lib/siteData";

const tabs = [
  { key: "about", label: "About Me" },
  { key: "certificate", label: "Certificate" },
];

function AboutContent() {
  return (
    <div className="space-y-8 transition-all duration-300">
      <div className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-headline font-bold">About Me</h2>
        <p className="text-on-surface-variant font-body leading-relaxed text-lg">
I am a Fullstack Developer specializing in building scalable web applications and interactive digital experiences using modern technologies such as React.js, Next.js, Node.js, Express.js, Laravel, and Flask.

I have hands-on experience in IoT systems, 3D visualization, and data-driven applications, including building smart systems, real-time monitoring using Blynk and Telegram, and interactive 3D environments using Three.js and Blender.

I also develop AI-powered features such as chatbot systems using OpenRouter APIs, and I am passionate about creating efficient, impactful, and visually engaging technology solutions.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl">
          <p className="text-3xl font-headline font-bold text-secondary">10+</p>
          <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Completed Projects</p>
        </div>
        <div className="glass-card p-6 rounded-2xl">
          <p className="text-3xl font-headline font-bold text-secondary">5+</p>
          <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Clients</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            aria-label={link.label}
            className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover:bg-primary/20 transition-colors duration-300"
            href={link.href}
          >
            <span className="material-symbols-outlined">{link.icon}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function CertificateContent() {
  const scrollerRef = useRef(null);

  const scrollCertificates = (direction) => {
    if (!scrollerRef.current) return;

    const card = scrollerRef.current.querySelector("article");
    const scrollAmount = card ? card.getBoundingClientRect().width + 24 : 320;

    scrollerRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 transition-all duration-300">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-4 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Certificates</h2>
          <p className="text-on-surface-variant font-body leading-relaxed text-lg">
            A selection of certifications that reflect my focus on building polished interfaces, scalable backend systems, and end-to-end product experiences.
          </p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            aria-label="Scroll certificates left"
            className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-on-surface transition-all duration-300 hover:bg-primary/15 hover:text-primary"
            onClick={() => scrollCertificates(-1)}
            type="button"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button
            aria-label="Scroll certificates right"
            className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-on-surface transition-all duration-300 hover:bg-primary/15 hover:text-primary"
            onClick={() => scrollCertificates(1)}
            type="button"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
      <div
        ref={scrollerRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {certificates.map((certificate) => (
          <article
            key={certificate.title}
            className="glass-card h-[320px] min-w-[80%] snap-start rounded-3xl overflow-hidden border border-outline-variant/30 p-5 flex flex-col gap-3 justify-between shadow-[0_18px_50px_rgba(0,0,0,0.25)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_24px_70px_rgba(129,236,255,0.18)] sm:min-w-[calc(50%-0.75rem)] lg:min-w-[45%]"
          >
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-surface/40">
              <Image
                alt={certificate.title}
                className="w-full h-full object-cover"
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, (min-width: 640px) 45vw, 100vw"
                src={certificate.image}
              />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-label uppercase tracking-[0.2em] text-primary">
                  <span>{certificate.issuer}</span>
                  <span className="text-outline">/</span>
                  <span className="text-on-surface-variant">{certificate.year}</span>
                </div>
                <h3 className="text-xl font-headline font-bold leading-tight">{certificate.title}</h3>
              </div>
              <p
                className="line-clamp-3 text-sm leading-relaxed text-on-surface-variant"
                style={{
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: 3,
                  overflow: "hidden",
                }}
              >
                {certificate.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <section className="py-24 px-6 lg:px-20 relative" id="about">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -z-10"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] gap-16 lg:gap-20 items-center lg:items-start">
        <div className="relative">
          <div className="relative h-[420px] sm:h-[500px] max-w-[420px] mx-auto rounded-[2rem] border-2 border-outline-variant/30 glass-card p-4 sm:p-5">
            <div className="relative h-full rounded-[1.5rem] overflow-hidden bg-surface/40 px-4 pt-6">
              <div className="absolute inset-x-6 top-4 h-20 rounded-full bg-primary/10 blur-3xl"></div>
              <Image
                alt="Muhammad Ibnu Setiawan"
                className="w-full h-full object-contain object-top rounded-[1.5rem]"
                fill
                sizes="(min-width: 1024px) 32vw, 100vw"
                src="/models/fotoibnu.png"
              />
            </div>
          </div>
          <div className="absolute bottom-4 right-0 md:-bottom-8 md:-right-2 glass-card p-6 md:p-8 rounded-3xl space-y-2 hidden md:block">
            <p className="text-4xl font-headline font-bold text-primary">1+</p>
            <p className="text-sm font-label font-bold uppercase tracking-widest">Years Experience</p>
          </div>
        </div>
        <div className="space-y-8">
          <div className="inline-flex w-full sm:w-auto rounded-2xl glass-card p-2 gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;

              return (
                <button
                  key={tab.key}
                  aria-pressed={isActive}
                  className={`rounded-xl px-5 py-3 text-sm font-label font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-surface shadow-[0_10px_30px_rgba(129,236,255,0.35)]"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
                  }`}
                  onClick={() => setActiveTab(tab.key)}
                  type="button"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <div className="relative">
            <div
              className={`transition-all duration-300 ${
                activeTab === "about" ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none absolute inset-0 translate-y-4"
              }`}
            >
              <AboutContent />
            </div>
            <div
              className={`transition-all duration-300 ${
                activeTab === "certificate" ? "opacity-100 translate-y-0 relative" : "opacity-0 pointer-events-none absolute inset-0 translate-y-4"
              }`}
            >
              <CertificateContent />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
