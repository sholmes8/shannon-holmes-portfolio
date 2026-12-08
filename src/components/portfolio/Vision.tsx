const capabilities = [
  {
    title: "Software Engineering",
    description: "React, TypeScript, JavaScript, Node.js, Java, C#",
  },
  {
    title: "Quality & Testing",
    description: "Test execution, debugging, API testing, Postman",
  },
  {
    title: "Data & Analytics",
    description: "SQL, Excel, data analysis, relational databases",
  },
  {
    title: "Systems & IT",
    description: "Windows, networking fundamentals, enterprise systems",
  },
  {
    title: "Development Tools",
    description: "Git, GitHub, Jira, VS Code, Jenkins",
  },
  {
    title: "Product & Design",
    description: "UI development, workflows, human-centered design",
  },
];

export function Vision() {
  return (
    <section className="section reveal" id="skills" aria-labelledby="skills-title">
      <div className="section-top">
        <div>
          <div className="index">04 / Capabilities</div>
          <h2 className="display" id="skills-title">
            Technical Index.
          </h2>
        </div>
      </div>
      <div className="skills">
        {capabilities.map((capability, index) => (
          <article className="skill" key={capability.title}>
            <div className="index">{String(index + 1).padStart(2, "0")}</div>
            <h3>{capability.title}</h3>
            <p>{capability.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
