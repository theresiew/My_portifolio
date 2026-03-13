import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { certificates } from "../data";

const Certificates = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="certificates"
      ref={ref}
      style={{
        padding: "120px 40px",
        background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(167,139,250,0.05) 0%, transparent 70%)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "12px", color: "#38bdf8", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "16px" }}>
            Credentials
          </p>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 800, color: "#ffffff" }}>
            My{" "}
            <span style={{ background: "linear-gradient(135deg, #a78bfa, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Certificates
            </span>
          </h2>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "15px", color: "#64748b", marginTop: "16px", maxWidth: "500px", margin: "16px auto 0" }}>
            Certified by Rwanda's Digital Talent Program in partnership with the Ministry of ICT and IHS
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px",
                padding: "32px",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${cert.color}40`;
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 20px 60px ${cert.color}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${cert.color}, transparent)` }} />
              <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
                <div style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  background: `${cert.color}15`,
                  border: `1px solid ${cert.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  flexShrink: 0,
                }}>
                  {cert.icon}
                </div>
                <div>
                  <h3 style={{
                    fontFamily: "Syne, sans-serif",
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#ffffff",
                    marginBottom: "8px",
                    lineHeight: 1.3,
                  }}>
                    {cert.title}
                  </h3>
                  <p style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "13px",
                    color: "#64748b",
                    marginBottom: "8px",
                    lineHeight: 1.5,
                  }}>
                    {cert.issuer}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "11px",
                      color: cert.color,
                      padding: "3px 10px",
                      borderRadius: "6px",
                      background: `${cert.color}15`,
                      border: `1px solid ${cert.color}30`,
                    }}>
                      {cert.date}
                    </span>
                    <span style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "11px",
                      color: "#34d399",
                      padding: "3px 10px",
                      borderRadius: "6px",
                      background: "rgba(52,211,153,0.1)",
                      border: "1px solid rgba(52,211,153,0.3)",
                    }}>
                      ✓ Verified
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;