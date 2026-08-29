export const ProjectSection = () => {
  const projects = [
    {
      index: "01",
      title: "Alfred SMS Assistant",
      link: "https://alfredbusiness.com",
      desc: "An AI-powered, multi-tenant SMS assistant for business workflow automation. The product combines messaging, scheduling, CRM actions, and authenticated tool execution in one system.",
      tags: ".NET · Blazor · Twilio · MCP",
    },
    {
      index: "02",
      title: "Healthcare Workflow Platform",
      link: "mailto:fahim.dcc2017@gmail.com",
      desc: "Internal .NET and MySQL healthcare software designed to manage patient procedure flows, reliability fixes, and feature delivery across clinical systems.",
      tags: ".NET · MySQL · JS · Telerik",
    },
    {
      index: "03",
      title: "Java Authentication Module",
      link: "https://github.com/fizur20-1",
      desc: "Internship project at Walton covering Oracle database schemas, role-based user/admin authentication modules, and bookstore inventory CRUD flows.",
      tags: "Java · Grails · Spring · Oracle",
    },
  ];

  return (
    <section id="projects" className="section-split content-section">
      <div className="section-kicker">04 / Projects</div>

      <div className="section-body text-left">
        <div className="section-heading-row">
          <h2>Selected projects</h2>
          <a className="small-link" href="https://github.com/fizur20-1" target="_blank" rel="noreferrer">
            More on GitHub →
          </a>
        </div>

        <div className="list-stack">
          {projects.map((project) => (
            <article key={project.index} className="project-row">
              <div className="row-index">{project.index}</div>
              <div className="row-main">
                <h3>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                <p>{project.desc}</p>
              </div>
              <div className="row-tags">{project.tags}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
