// Offline answers used when the AI service cannot be reached. No network, no key.
const CONTACT = "Email **fahim.dcc2017@gmail.com** or call **+88 01631451275**.";

const TOPICS = [
  [/contact|e-?mail|phone|call|reach|hire|hiring|linkedin|github/i,
    `${CONTACT}\n- GitHub: fizur20-1\n- LinkedIn: mostafizur-rahman-fahim`],
  [/\bcv\b|resume|résumé/i,
    "You can download his CV with the **Download CV** button at the top of the page."],
  [/alfred|sms|\bmcp\b|project/i,
    "**Alfred SMS** is an AI-powered multi-tenant SMS assistant. He built MCP-based flows for email, calendar and meeting scheduling, custom authentication, and provider routing, using .NET, SQL Server and Blazor."],
  [/hd ?clinical|endoscopy|junior/i,
    "At **HD Clinical** (January 2024 – December 2025) he was a Junior Software Engineer: MySQL optimisation for endoscopy systems, a .NET procedure manager, and JavaScript/Telerik UI controls."],
  [/walton|intern/i,
    "At **Walton** (August – November 2023) he was a Java Developer Intern, building Grails/Spring Boot role modules and an Oracle CRUD app."],
  [/wafi|experience|work|job|career|company/i,
    "- **Wafi Solutions**, Software Engineer (January 2026 – present)\n- **HD Clinical**, Junior Software Engineer (2024 – 2025)\n- **Walton**, Java Developer Intern (2023)"],
  [/skill|stack|tech|language|framework|database|\.net|c#|sql|python|java/i,
    "- **Languages:** C#, SQL, JavaScript, Python, Java, C++\n- **Frameworks:** .NET, ASP.NET Core, Blazor, Spring Boot, Grails\n- **Databases:** SQL Server, MySQL, Oracle\n- **Integrations:** Twilio, Microsoft Graph, HubSpot, Salesforce, Plaid, Zapier, n8n, MCP"],
  [/educat|study|studied|universit|degree|gpa|aiub|college|school/i,
    "BSc in Computer Science from **AIUB** (2020–2023), GPA 3.91/4.00, Magna Cum Laude."],
  [/achieve|award|medal|certif|leetcode|codeforces|competitive|problem/i,
    "- 300+ competitive programming problems solved\n- Silver Medal and Dean's List at AIUB\n- Cisco IT Essentials (2020)"],
  [/\b(hi|hello|hey|salam)\b/i,
    "Hello! Ask me about his experience, skills, projects or how to contact him."],
  [/thank|great|nice|awesome|cool|good/i,
    "Thank you! Anything else you would like to know about him?"],
];

export const localAnswer = (question) =>
  TOPICS.find(([pattern]) => pattern.test(question))?.[1] ??
  `I can answer questions about his experience, skills, projects, education and achievements. For anything else: ${CONTACT}`;
