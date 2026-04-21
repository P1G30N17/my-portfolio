import React from "react";

export default function Portfolio() {
  const projects = [
    {
      title: "Project One",
      description: "Short description of your coding project.",
      link: "https://github.com/P1G30N17"
    },
    {
      title: "Project Two",
      description: "Another project.",
      link: "https://github.com/P1G30N17"
    }
  ];

  return (
    <section style={styles.section}>
      <h1>Portfolio</h1>

      <div style={styles.grid}>
        {projects.map((p, i) => (
          <div key={i} style={styles.card}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <a href={p.link} target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "3rem 2rem",
    maxWidth: "900px",
    margin: "0 auto"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1rem"
  },
  card: {
    border: "1px solid #ddd",
    padding: "1rem",
    borderRadius: "8px"
  }
};