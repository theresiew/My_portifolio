import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "../data";
import { FiMapPin, FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "120px 40px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
      >
        {/* Left - Image with decoration */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              width: "100%",
              aspectRatio: "4/5",
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid rgba(167,139,250,0.2)",
              boxShadow: "0 0 60px rgba(167,139,250,0.1)",
            }}
          >
            <img
              src={personalInfo.photo}
              alt={personalInfo.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />
          </div>

          {/* Decorative box */}
          <div
            style={{
              position: "absolute",
              bottom: "-20px",
              right: "-20px",
              width: "120px",
              height: "120px",
              borderRadius: "16px",
              background: "rgba(167,139,250,0.1)",
              border: "1px solid rgba(167,139,250,0.3)",
              backdropFilter: "blur(10px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
            }}
          >
            <span
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "32px",
                fontWeight: 800,
                background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              4
            </span>
            <span
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: "11px",
                color: "#94a3b8",
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              DTP Certificates
            </span>
          </div>

          {/* Top left decoration */}
          <div
            style={{
              position: "absolute",
              top: "-16px",
              left: "-16px",
              width: "80px",
              height: "80px",
              borderRadius: "12px",
              background: "rgba(56,189,248,0.1)",
              border: "1px solid rgba(56,189,248,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
            }}
          >
            🇷🇼
          </div>
        </div>

        {/* Right - Text */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "12px",
              color: "#38bdf8",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            About Me
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "24px",
              color: "#ffffff",
            }}
          >
            Passionate about code{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              & data
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "15px",
              color: "#64748b",
              lineHeight: 1.9,
              marginBottom: "16px",
            }}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "15px",
              color: "#64748b",
              lineHeight: 1.9,
              marginBottom: "32px",
            }}
          >
            With certifications in Data Analysis, Data Science, and Software
            Development from Rwanda's prestigious Digital Talent Program, I am
            equipped to deliver world-class solutions that make a real impact.
          </motion.p>

          {/* Info items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginBottom: "32px",
            }}
          >
            {[
              { icon: <FiMapPin />, text: "Kigali, Rwanda" },
              { icon: <FiMail />, text: personalInfo.email },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#94a3b8",
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "#a78bfa", fontSize: "16px" }}>
                  {item.icon}
                </span>
                {item.text}
              </div>
            ))}
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
            style={{ display: "flex", gap: "12px" }}
          >
            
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
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(167,139,250,0.5)";
                e.currentTarget.style.color = "#a78bfa";
                e.currentTarget.style.background = "rgba(167,139,250,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = "#94a3b8";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <FiGithub />
            </a>
            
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
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(56,189,248,0.5)";
                e.currentTarget.style.color = "#38bdf8";
                e.currentTarget.style.background = "rgba(56,189,248,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = "#94a3b8";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <FiLinkedin />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;