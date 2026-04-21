import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2 style={{ margin: 0 }}>My Portfolio</h2>
      <div>
        <Link to="/" style={styles.link}>About</Link>
        <Link to="/portfolio" style={styles.link}>Portfolio</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "1rem 2rem",
    backgroundColor: "#111",
    color: "white",
    position: "sticky",
    top: 0
  },
  link: {
    color: "white",
    marginLeft: "1rem",
    textDecoration: "none"
  }
};