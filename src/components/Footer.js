import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} My Portfolio</p>
      <div style={styles.links}>
        <a href="https://github.com/P1G30N17" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/YOUR-LINKEDIN" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    textAlign: "center",
    padding: "2rem",
    marginTop: "2rem",
    borderTop: "1px solid #ddd"
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginTop: "0.5rem"
  }
};