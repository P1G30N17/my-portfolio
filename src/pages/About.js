import React from "react";

export default function About() {
  return (
    <section style={styles.section}>
      <h1>About Me</h1>
      <p>
        Hello! I'm a developer passionate about building clean, efficient,
        and user-friendly applications.
      </p>

      <h3>Skills</h3>
      <ul>
        <li>JavaScript / React</li>
        <li>HTML / CSS</li>
        <li>Git & GitHub</li>
        <li>Problem Solving</li>
      </ul>

      <h3>CV</h3>
      <a href="/cv.pdf" download style={styles.button}>
        Download CV
      </a>
    </section>
  );
}

const styles = {
  section: {
    padding: "3rem 2rem",
    maxWidth: "900px",
    margin: "0 auto"
  },
  button: {
    display: "inline-block",
    padding: "0.75rem 1.5rem",
    backgroundColor: "#111",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
    marginTop: "1rem"
  }
};
