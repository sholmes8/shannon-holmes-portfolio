const capabilities = [
  {
    title: "Software Engineering",
    description: "Java, Python, JavaScript, C#, C++, Kotlin, HTML/CSS",
  },
  {
    title: "Application Development",
    description: "React, Node.js, Express.js, REST APIs, OpenAI API",
  },
  {
    title: "Data & Analytics",
    description: "SQL, PostgreSQL, MySQL, SQLite, Power BI, Tableau, Excel",
  },
  {
    title: "Systems & Networking",
    description: "Windows, TCP/IP, DNS, DHCP, LAN/WAN, wireless networking",
  },
  {
    title: "Development Tools",
    description: "Git, GitHub, Jira, Postman, Jenkins, VS Code, ServiceNow, Android Studio",
  },
  {
    title: "Quality & Delivery",
    description: "Software QA, test execution, defect analysis, debugging, Agile/Scrum, SDLC",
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
