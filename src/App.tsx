import { useEffect, useRef, useState } from "react";
import Home from "./Home";
import ProjectDetail from "./ProjectDetail";
import { PROJECTS } from "./portfolio";

const pageTitle = "Fernando Luis | Portfólio";

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const previousProject = useRef<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const project = PROJECTS.find(({ key }) => hash === `#projetos/${key}`);
  const projectKey = project?.key ?? null;

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  useEffect(() => {
    document.title = project ? `${project.title} | Fernando Luis` : pageTitle;

    if (projectKey) {
      window.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    } else if (previousProject.current || hash) {
      const section = document.getElementById(hash.slice(1));
      section?.scrollIntoView();
      if (previousProject.current) {
        (section ?? document.getElementById("sobre"))?.focus({ preventScroll: Boolean(section) });
      }
    }

    previousProject.current = projectKey;
  }, [hash, project, projectKey]);

  return (
    <div className="site">
      <a className="skip-link" href="#conteudo" onClick={(event) => {
        event.preventDefault();
        document.getElementById("conteudo")?.focus();
      }}>
        Ir para o conteúdo
      </a>
      <header className="site-header">
        <div className="shell header-row">
          <a className="brand" href="#sobre">Fernando Luis</a>
          <nav aria-label="Navegação principal">
            {project ? (
              <a href="#projetos">Voltar aos projetos</a>
            ) : (
              <>
                <a href="#sobre">Sobre</a>
                <a href="#stacks">Stacks</a>
                <a href="#projetos">Projetos</a>
              </>
            )}
          </nav>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        {project ? <ProjectDetail project={project} headingRef={heading} /> : <Home />}
      </main>
      <footer className="site-footer">
        <div className="shell footer-row">
          <span>Fernando Luis Costa Fernandes</span>
          <span>Engenharia da Computação — CEUMA</span>
        </div>
      </footer>
    </div>
  );
}
