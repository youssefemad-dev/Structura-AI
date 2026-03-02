import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import NavBar from "Components/NavBar";
import { ArrowRight, Layers, Clock, ArrowUpRight } from "lucide-react";
import Button from "Components/ui/Button";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="home">
      <NavBar />
      <section className="hero">
        <div className="announce">
          <div className="dot">
            <div className="pulse"></div>
          </div>
          <p>Introducing Structura AI</p>
        </div>
        <h1>
          Build beautiful sapces at the speed of the thought with Structura AI
        </h1>
        <p className="subtitle">
          Structura AI is an AI-powered design tool that transforms your ideas
          into stunning 3D models in seconds. Say goodbye to complex software
          and hello to effortless creativity.
        </p>
        <div className="actions">
          <a href="upload" className="cta">
            Get Started <ArrowRight className="icon" />{" "}
          </a>
          <Button variant="outline" size="lg" className="demo">
            Watch Demo
          </Button>
        </div>
        <div id="upload" className="upload-shell">
          <div className="grid-overlay" />
          <div className="upload-card">
            <div className="upload-head">
              <div className="upload-icon">
                <Layers className="icon" />
              </div>

              <h3>Upload your floor plan and let Structura AI do the rest</h3>
              <p>Supports JPG, PNG, formats up to 10MB</p>
            </div>

            <p>Upload images</p>
          </div>
        </div>
      </section>

      <section className="projects">
        <div className="section-inner">
          <div className="section-head">
            <div className="copy">
              <h2>Projects</h2>
              <p>
                Your latest work and shared community projects, all in one
                place.
              </p>
            </div>
          </div>

          <div className="projects-grid">
            <div className="project-card group">
              <div className="preview">
                <img
                  src="https://roomify-mlhuk267-dfwu1i.puter.site/projects/1770803585402/rendered.png"
                  alt="project"
                />
                <div className="badge">
                  <span>Community</span>
                </div>
              </div>
              <div className="card-body">
                <div>
                  <h3>Modern Family Home</h3>
                  <div className="meta">
                    <Clock size={12}></Clock>
                    <span>{new Date("02.28.2026").toLocaleDateString()}</span>
                    <span>By Youssef Emad</span>
                  </div>
                </div>
                <div className="arrow">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
