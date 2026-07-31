const groups = [
  {
    title: "Frontend",
    chips: ["HTML", "CSS", "JavaScript", "React JS", "Next JS"],
  },
  {
    title: "Backend & AI",
    chips: ["Node JS", "Express JS", "NLP", "Machine Learning", "Deep Learning"],
  },
  {
    title: "Databases",
    chips: ["MongoDB", "PostgreSQL", "SQLite"],
    fullWidth: true,
  },
];

export default function Skills() {
  return (
    <section id="stack">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">03</span>
          <h2 className="sec-title">Skills</h2>
          <div className="sec-line"></div>
        </div>
        <div className="stack-groups">
          {groups.map((group) => (
            <div
              className="stack-card"
              key={group.title}
              style={group.fullWidth ? { gridColumn: "1 / -1" } : undefined}
            >
              <div className="grp-title">{group.title}</div>
              <div className="chip-row">
                {group.chips.map((chip) => (
                  <span className="chip" key={chip}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
