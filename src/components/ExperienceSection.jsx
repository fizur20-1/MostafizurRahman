export const ExperienceSection = () => {
  const experiences = [
    {
      index: "01",
      company: "Wafi Solutions",
      role: "Software Engineer",
      date: "Jan 2026 – Present",
      desc: "Developing Alfred SMS, an AI-powered multi-tenant SMS assistant. Designing third-party integrations (Twilio, Nango, Google, Outlook, HubSpot, Salesforce, Plaid) and authenticated Model Context Protocol (MCP) server workflows in a Clean Architecture .NET and SQL Server stack.",
      tags: ".NET · Blazor · SQL Server · MCP",
    },
    {
      index: "02",
      company: "HD Clinical Limited",
      role: "Junior Software Engineer",
      date: "Jan 2024 – Dec 2025",
      desc: "Optimized relational database schemas with MySQL stored procedures, triggers, views, and dynamic queries. Shipped backend components in .NET and improved user interfaces with JavaScript for endoscopy procedure platforms.",
      tags: "MySQL · .NET · JavaScript · DevOps",
    },
    {
      index: "03",
      company: "Walton",
      role: "Java Developer Intern",
      date: "Aug 2023 – Nov 2023",
      desc: "Engineered role-based authentication modules and inventory CRUD endpoints using Grails and Spring Boot. Formulated Oracle database queries and schema updates during system migrations.",
      tags: "Java · Grails · Spring Boot · Oracle",
    },
  ];

  return (
    <section id="experience" className="section-split content-section">
      <div className="section-kicker">03 / Experience</div>

      <div className="section-body text-left">
        <div className="section-heading-row">
          <h2>Professional experience</h2>
        </div>

        <div className="list-stack">
          {experiences.map((exp) => (
            <article key={exp.index} className="project-row">
              <div className="row-index">{exp.index}</div>
              <div className="row-main">
                <h3>
                  {exp.company}{" "}
                  <span style={{ fontSize: "16px", fontWeight: "normal", color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
                    — {exp.role} ({exp.date})
                  </span>
                </h3>
                <p>{exp.desc}</p>
              </div>
              <div className="row-tags">{exp.tags}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
