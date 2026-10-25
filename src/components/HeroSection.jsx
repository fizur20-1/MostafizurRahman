import { Github, Linkedin, Facebook, Download, Mail } from "lucide-react";

const assetBase = import.meta.env.BASE_URL;

export const HeroSection = () => {
  return (
    <section id="hero" className="hero section-split">
      <div className="section-kicker">01 / Intro</div>

      <div className="hero-content hero-layout">
        <div className="hero-copy text-left">
          <p className="overline">Software Engineer · .NET · Full-stack</p>
          <h1>Hello! I’m Mostafizur Rahman.</h1>
          <p className="lead">
            I build multi-tenant .NET systems, integration-heavy backend workflows, and AI-powered business tools.
          </p>
          <p className="summary">
            My current work centers on Alfred SMS at Wafi Solutions, an AI-assisted SMS assistant platform integrating Twilio, Google APIs, Outlook, HubSpot, Salesforce, Plaid, Zapier, n8n, and authenticated MCP (Model Context Protocol) automation.
          </p>

          <div className="hero-links" aria-label="Featured links">
            <a href="https://github.com/fizur20-1" target="_blank" rel="noreferrer">
              <Github className="link-icon" size={16} />
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/mostafizur-rahman-fahim/" target="_blank" rel="noreferrer">
              <Linkedin className="link-icon link-icon-contact" size={16} />
              <span>LinkedIn</span>
            </a>
            <a href="https://www.facebook.com/Mostafizur.rahman776" target="_blank" rel="noreferrer">
              <Facebook className="link-icon link-icon-contact" size={16} />
              <span>Facebook</span>
            </a>
            <a href={`${assetBase}MD._MOSTAFIZUR_RAHMAN_CV.pdf`} download>
              <Download className="link-icon" size={16} />
              <span>Download CV</span>
            </a>
            <a href="#contact">
              <Mail className="link-icon link-icon-contact" size={16} />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
