import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { personalInfo } from "../data";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Certificates", to: "certificates" },
    { name: "Contact", to: "contact" },
  ];

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: scrolled ? "12px 40px" : "20px 40px",
    background: scrolled ? "rgba(4,4,10,0.9)" : "transparent",
    backdropFilter: scrolled ? "blur(20px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
    transition: "all 0.4s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  const logoStyle = {
    fontFamily: "Syne, sans-serif",
    fontWeight: 700,
    fontSize: "20px",
    background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    cursor: "pointer",
  };

  const linksWrapStyle = {
    display: "flex",
    gap: "32px",
    alignItems: "center",
  };

  const linkStyle = {
    fontFamily: "DM Sans, sans-serif",
    fontSize: "13px",
    color: "#94a3b8",
    cursor: "pointer",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    transition: "color 0.3s ease",
  };

  const hireBtnStyle = {
    padding: "8px 20px",
    borderRadius: "50px",
    border: "1px solid rgba(167,139,250,0.4)",
    color: "#a78bfa",
    fontSize: "13px",
    fontFamily: "DM Sans, sans-serif",
    textDecoration: "none",
    transition: "all 0.3s ease",
    background: "transparent",
  };

  return (
    <nav style={navStyle}>
      <div style={logoStyle}>Theresie.dev</div>
      <div style={linksWrapStyle}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            smooth={true}
            duration={600}
            offset={-80}
            style={linkStyle}
            onMouseEnter={(e) => (e.target.style.color = "#a78bfa")}
            onMouseLeave={(e) => (e.target.style.color = "#94a3b8")}
          >
            {link.name}
          </Link>
        ))}
        <a href={`mailto:${personalInfo.email}`} style={hireBtnStyle}>
          Hire Me
        </a>
      </div>
    </nav>
  );
};

export default Navbar;