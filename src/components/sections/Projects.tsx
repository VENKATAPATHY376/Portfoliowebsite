"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Project } from "@/types/project";

export default function Projects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const panel = panels.current[active];
    if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(panel.children, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" });
  }, [active]);

  const current = projects[active];

  return (
    <div className="work-grid">
      <div className="project-list">
        {projects.map((p, i) => {
          const open = i === active;
          return (
            <article className="project-row" data-open={open} key={p.number}>
              <h3>
                <button
                  type="button"
                  id={`project-${p.number}`}
                  aria-expanded={open}
                  aria-controls={`project-panel-${p.number}`}
                  onClick={() => setActive(i)}
                >
                  <span className="project-number">{p.number}</span>
                  <span className="project-heading">
                    <span className="project-category">{p.category}</span>
                    <span className="project-title">{p.name}</span>
                  </span>
                  <span className="project-toggle" aria-hidden="true">
                    {open ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                className="project-detail"
                id={`project-panel-${p.number}`}
                role="region"
                aria-labelledby={`project-${p.number}`}
                hidden={!open}
                ref={(el) => {
                  panels.current[i] = el;
                }}
              >
                <p className="project-summary">{p.summary}</p>
                <ul className="contribution-list">
                  {p.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <dl className="fact-grid">
                  {p.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="tag-list" aria-label="Technologies">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.href ? (
                  <a className="text-link" href={p.href} target="_blank" rel="noreferrer">
                    View project <span>↗</span>
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <div className="work-visual">
        <span className="visual-number" aria-hidden="true">{current.number}</span>
        <span className="visual-index">FIG. {current.number}</span>
        <span className="visual-caption">{current.name}</span>
      </div>
    </div>
  );
}
