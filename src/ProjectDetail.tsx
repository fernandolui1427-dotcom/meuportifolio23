import type { Ref } from "react";
import type { Project } from "./portfolio";

export default function ProjectDetail({ project, headingRef }: {
  project: Project;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  return (
    <article>
      <header className="case-header">
        <div className="shell">
          <p className="eyebrow">{project.client}</p>
          <h1 ref={headingRef} tabIndex={-1}>{project.title}</h1>
        </div>
      </header>
      <div className="shell case-grid">
        <div className="case-content">
          <section aria-labelledby="problema">
            <h2 className="case-label" id="problema">Contexto</h2>
            <p>{project.problem}</p>
          </section>
          <section aria-labelledby="proposta">
            <h2 className="case-label" id="proposta">A proposta</h2>
            <p>{project.description}</p>
          </section>
          <section aria-labelledby="processo">
            <h2 className="case-label" id="processo">Processo de prototipação</h2>
            <ol className="steps">
              {project.steps.map(({ label, text }) => (
                <li key={label}>
                  <h3>{label}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="case-sidebar" aria-labelledby="case-tecnologias">
          <h2 className="case-label" id="case-tecnologias">Tecnologias</h2>
          <ul className="tags">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h2 className="case-label">Cliente</h2>
          <p>{project.client}</p>
        </aside>
      </div>
      <div className="case-footer">
        <div className="shell">
          <a className="back-link" href="#projetos"><span aria-hidden="true">←</span> Voltar aos projetos</a>
        </div>
      </div>
    </article>
  );
}
