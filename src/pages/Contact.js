import React from "react";

export default function Contact() {
  return (
    <section style={styles.section}>
      <h1>Contact</h1>
      <p>Get in touch:</p>

      <ul>
        <li>Email: your.email@example.com</li>
        <li>
          GitHub: <a href="https://github.com/P1G30N17">github.com/P1G30N17</a>
        </li>
        <li>
          LinkedIn: <a href="https://www.linkedin.com/in/YOUR-LINKEDIN">Profile</a>
        </li>
      </ul>
    </section>
  );
}

const styles = {
  section: {
    padding: "3rem 2rem",
    maxWidth: "900px",
    margin: "0 auto"
  }
};