export const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: "C#, SQL, JavaScript, HTML/CSS, Java, Python, C++",
    },
    {
      title: "Frameworks & Platforms",
      skills: ".NET, ASP.NET Core, Blazor, Spring Boot, Grails, Telerik UI",
    },
    {
      title: "Databases",
      skills: "SQL Server, MySQL, Oracle",
    },
    {
      title: "APIs & Automations",
      skills: "REST APIs, Webhooks, Twilio, Nango, Google APIs, Microsoft Graph, HubSpot, Salesforce, Plaid, Zapier, n8n, MCP (Model Context Protocol)",
    },
  ];

  return (
    <section id="skills" className="section-split content-section">
      <div className="section-kicker">06 / Skills</div>

      <div className="section-body text-left">
        <h2>Tools and interests</h2>

        <div className="skills-grid">
          {skillCategories.map((cat, index) => (
            <div key={index}>
              <h3>{cat.title}</h3>
              <p>{cat.skills}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
