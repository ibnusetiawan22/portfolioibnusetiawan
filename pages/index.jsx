import Head from "next/head";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const About = dynamic(() => import("@/components/About"));
const WorkExperience = dynamic(() => import("@/components/WorkExperience"));
const Skills = dynamic(() => import("@/components/Skills"));
const Projects = dynamic(() => import("@/components/Projects"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      <Head>
        <title>Muhammad Ibnu Setiawan | Portfolio</title>
        <meta content="width=device-width, initial-scale=1.0" name="viewport" />
      </Head>
      <main className="dark selection:bg-primary/30">
        <Navbar />
        <Hero />
        <About />
        <WorkExperience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
