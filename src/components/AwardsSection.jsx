export const AwardsSection = () => {
  const awards = [
    {
      year: "2023",
      title: "BSc in Computer Science",
      desc: "American International University-Bangladesh (AIUB). Graduated with GPA 3.91/4.00, earning Magna Cum Laude honors.",
      link: "https://www.aiub.edu/",
    },
    {
      year: "2023",
      title: "Magna Cum Laude",
      desc: "Awarded Silver Medal and placed on the Dean's Award List for academic excellence throughout 2020–2023.",
      link: "https://www.aiub.edu/",
    },
    {
      year: "Active",
      title: "300+ Solved Problems",
      desc: "Competitive programming profiles spanning LeetCode (280+ problems), Codeforces, AtCoder, and HackerRank.",
      link: "https://github.com/fizur20-1",
    },
    {
      year: "2022",
      title: "A2i Workshop Participant",
      desc: "Participated in the special workshop on Bangladesh National Portal A2i, focusing on state-level digital workflows.",
      link: "https://a2i.gov.bd/",
    },
    {
      year: "2020",
      title: "Cisco IT Essentials",
      desc: "Completed certification with Cisco Networking Academy, covering core computer infrastructure and troubleshooting.",
      link: "https://www.netacad.com/",
    },
    {
      year: "2019",
      title: "Higher Secondary Certificate",
      desc: "Completed secondary education at Dhaka City College, achieving a CGPA of 4.91/5.00 in Science.",
      link: "https://www.dhakacitycollege.edu.bd/",
    },
  ];

  return (
    <section id="achievements" className="section-split content-section">
      <div className="section-kicker">05 / Awards</div>

      <div className="section-body">
        <h2>Selected achievements</h2>

        <div className="award-grid">
          {awards.map((award, index) => (
            <a
              key={index}
              className="award-card"
              href={award.link}
              target="_blank"
              rel="noreferrer"
            >
              <span>{award.year}</span>
              <h3>{award.title}</h3>
              <p>{award.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
