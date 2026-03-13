import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "../data";
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";

const Contact = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: "120px 40px",
        background:
          "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(167,139,250,0.08) 0%, transparent 70%)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <p
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "12px",
              color: "#38bdf8",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Get In Touch
          </p>

          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            Let's Work{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Together
            </span>
          </h2>

          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "15px",
              color: "#64748b",
              marginTop: "16px",
              maxWidth: "500px",
              margin: "16px auto 0",
            }}
          >
            I am open to full-time roles, freelance projects, and collaborations.
            Let's build something amazing!
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "start",
          }}
        >
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#ffffff",
                marginBottom: "32px",
              }}
            >
              Contact Information
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                marginBottom: "40px",
              }}
            >
              {[
                {
                  icon: <FiMail />,
                  label: "Email",
                  value: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                },
                {
                  icon: <FiMail />,
                  label: "Email 2",
                  value: personalInfo.email2,
                  href: `mailto:${personalInfo.email2}`,
                },
                {
                  icon: <FiMapPin />,
                  label: "Location",
                  value: "Kigali, Rwanda",
                  href: "#",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    textDecoration: "none",
                    padding: "16px 20px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(167,139,250,0.3)";
                    e.currentTarget.style.background =
                      "rgba(167,139,250,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.06)";
                    e.currentTarget.style.background =
                      "rgba(255,255,255,0.02)";
                  }}
                >
                  <span style={{ color: "#a78bfa", fontSize: "20px" }}>
                    {item.icon}
                  </span>

                  <div>
                    <p
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "11px",
                        color: "#64748b",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginBottom: "4px",
                      }}
                    >
                      {item.label}
                    </p>

                    <p
                      style={{
                        fontFamily: "DM Sans, sans-serif",
                        fontSize: "14px",
                        color: "#e2e8f0",
                      }}
                    >
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div style={{ display: "flex", gap: "12px" }}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.03)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#94a3b8",
                  fontSize: "18px",
                  textDecoration: "none",
                }}
              >
                <FiGithub />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.03)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#94a3b8",
                  fontSize: "18px",
                  textDecoration: "none",
                }}
              >
                <FiLinkedin />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "20px",
              padding: "40px",
            }}
          >
           <h3
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#ffffff",
                marginBottom: "32px",
              }}
            >
              Send a Message
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontFamily: "DM Sans, sans-serif", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(167,139,250,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
              <div>
                <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>Your Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontFamily: "DM Sans, sans-serif", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(167,139,250,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
              <div>
                <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>Message</label>
                <textarea
                  placeholder="Tell me about your project..."
                  rows={5}
                  style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontFamily: "DM Sans, sans-serif", fontSize: "14px", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(167,139,250,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
            </div>

            <button
              onClick={() =>
                (window.location.href = `mailto:${personalInfo.email}`)
              }
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "14px 32px",
                background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                border: "none",
                borderRadius: "10px",
                color: "#04040a",
                fontFamily: "Syne, sans-serif",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                width: "100%",
              }}
            >
              <FiSend />
              Send Message
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            textAlign: "center",
            marginTop: "80px",
            paddingTop: "40px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "14px",
              color: "#64748b",
            }}
          >
            Built with React by{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: 600,
              }}
            >
              Icyitegetse Theresie
            </span>{" "}
            — 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;