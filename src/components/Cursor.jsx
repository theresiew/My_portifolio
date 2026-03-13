import { useEffect, useState } from "react";

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const moveFollower = (e) => {
      setTimeout(() => {
        setFollower({ x: e.clientX, y: e.clientY });
      }, 80);
    };

    const handleHoverOn = () => setIsHovering(true);
    const handleHoverOff = () => setIsHovering(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousemove", moveFollower);

    const hoverElements = document.querySelectorAll("a, button");
    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverOn);
      el.addEventListener("mouseleave", handleHoverOff);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousemove", moveFollower);
    };
  }, []);

  return (
    <>
      <div
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
          width: isHovering ? "20px" : "10px",
          height: isHovering ? "20px" : "10px",
          background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
          borderRadius: "50%",
          position: "fixed",
          pointerEvents: "none",
          zIndex: 9999,
          transition: "width 0.2s, height 0.2s",
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          left: `${follower.x}px`,
          top: `${follower.y}px`,
          transform: "translate(-50%, -50%)",
          width: isHovering ? "50px" : "36px",
          height: isHovering ? "50px" : "36px",
          border: "1px solid rgba(167, 139, 250, 0.5)",
          borderRadius: "50%",
          position: "fixed",
          pointerEvents: "none",
          zIndex: 9998,
          transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
          mixBlendMode: "screen",
        }}
      />
    </>
  );
};

export default Cursor;