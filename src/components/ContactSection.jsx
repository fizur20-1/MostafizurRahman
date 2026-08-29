export const ContactSection = () => {
  const contacts = [
    {
      platform: "GitHub",
      handle: "fizur20-1",
      link: "https://github.com/fizur20-1",
    },
    {
      platform: "LinkedIn",
      handle: "mostafizur-rahman-fahim",
      link: "https://www.linkedin.com/in/mostafizur-rahman-fahim/",
    },
    {
      platform: "Facebook",
      handle: "Mostafizur.rahman776",
      link: "https://www.facebook.com/Mostafizur.rahman776",
    },
    {
      platform: "Email",
      handle: "fahim.dcc2017@gmail.com",
      link: "mailto:fahim.dcc2017@gmail.com",
    },
    {
      platform: "Phone",
      handle: "+88 01631451275",
      link: "tel:+8801631451275",
    },
  ];

  return (
    <section id="contact" className="section-split content-section contact-section">
      <div className="section-kicker">07 / Contact</div>

      <div className="section-body text-left">
        <h2>Get in touch</h2>
        <p>
          You can find my projects, professional credentials, and contact lines through the channels below.
        </p>

        <div className="contact-grid">
          {contacts.map((contact, index) => (
            <a
              key={index}
              href={contact.link}
              target="_blank"
              rel="noreferrer"
            >
              <strong>{contact.platform}</strong>
              <span>{contact.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
