import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "../data";

const Skills = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: "120px 40px",
        background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(167,139,250,0.05) 0%, transparent 70%)",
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
            What I Know
          </p>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 800, color: "#ffffff" }}>
            Technical{" "}
            <span style={{ background: "linear-gradient(135deg, #a78bfa, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Skills
            </span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "32px" }}>
          {skills.map((group, gi) => (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px",
                padding: "32px",
              }}
            >
              <h3 style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "16px",
                fontWeight: 700,
                color: group.color,
                marginBottom: "24px",
                paddingBottom: "12px",
                borderBottom: `1px solid ${group.color}20`,
              }}>
                {group.category}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {group.items.map((skill, si) => (
                  <div key={si}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "14px", color: "#e2e8f0" }}>
                        {skill.name}
                      </span>
                      <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "12px", color: group.color }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: gi * 0.1 + si * 0.05, ease: "easeOut" }}
                        style={{
                          height: "100%",
                          borderRadius: "2px",
                          background: `linear-gradient(90deg, ${group.color}, ${group.color}99)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;