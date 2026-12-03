import { Github, ArrowDown } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { GITHUB_PROFILE, projects } from "@/lib/projects";

export default function HomePage() {
  return (
    <div className="portfolio-shell grain relative min-h-screen">
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <header className="mb-10 flex items-center justify-between animate-fade-up">
          <p className="font-display text-lg tracking-tight text-paper-50 sm:text-xl">
            Clinton Adorsoo
          </p>
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </header>

        <section className="relative mb-14 max-w-3xl animate-fade-up sm:mb-16">
          <p
            className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-crimson-soft"
            style={{ animationDelay: "0.05s" }}
          >
            Portfolio
          </p>
          <h1 className="font-display text-4xl leading-[1.05] tracking-tight text-paper-50 sm:text-5xl lg:text-6xl">
            Clinton Adorsoo
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper-200/80 sm:text-lg">
            I am Clinton, a current student at Harvard University interested in building AI systems, practical tools, and
            research workflows. View my work below: open a live frontend then jump
            to my GitHub, or read the source Code.
          </p>
          <a
            href="#projects"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-paper-50/90 transition hover:text-white"
          >
            Browse projects
            <ArrowDown className="h-4 w-4 animate-float" />
          </a>
        </section>

        <section id="projects" className="scroll-mt-8">
          <h2 className="mb-6 font-display text-2xl text-paper-50 sm:text-3xl">
            Selected work
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-paper-200/55">
          <p>
            Portfolio - Clinton Adorsoo ·{" "}
            <a
              href={GITHUB_PROFILE}
              className="text-paper-100 underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/adclintoncodes
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
