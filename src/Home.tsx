import { PROJECTS, SKILLS } from "./portfolio";

export default function Home() {
  return (
    <>
      <section id="sobre" className="hero shell" tabIndex={-1} aria-labelledby="nome">
        <div>
          <p className="eyebrow muted">Engenharia da Computação — CEUMA</p>
          <h1 id="nome">Fernando<br /><span>Luis</span></h1>
          <p className="hero-summary">Desenvolvimento front-end, prototipação de sistemas e análise de dados.</p>
        </div>
        <div className="bio">
          <p>Estudo Engenharia da Computação na Universidade CEUMA e tenho direcionado minha formação para a intersecção entre interfaces bem construídas e dados bem usados.</p>
          <p>Trabalhei na prototipação de sistemas para instituições como a STC e a Granorte, onde o desafio era transformar processos manuais em fluxos digitais funcionais e fáceis de usar.</p>
          <p>Tenho interesse em automação de processos com ferramentas como n8n e em visualização de dados com Power BI — áreas em que programação e tomada de decisão se encontram diretamente.</p>
        </div>
      </section>

      <section id="stacks" className="section" tabIndex={-1} aria-labelledby="stacks-title">
        <div className="shell">
          <h2 id="stacks-title">Tecnologias</h2>
          <div className="skills-grid">
            {SKILLS.map(({ category, items }) => (
              <div key={category} className="skill-group">
                <h3 className="eyebrow muted">{category}</h3>
                <ul className="tags" aria-label={category}>
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projetos" className="section" tabIndex={-1} aria-labelledby="projetos-title">
        <div className="shell">
          <h2 id="projetos-title">Projetos</h2>
          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article className="project-card" key={project.key}>
                <p className="eyebrow">{project.client}</p>
                <h3>{project.title}</h3>
                <p className="card-description">{project.shortDesc}</p>
                <ul className="tags" aria-label="Tecnologias">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a className="case-link" href={`#projetos/${project.key}`} aria-label={`Ver detalhes de ${project.title}`}>
                  Ver detalhes <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
