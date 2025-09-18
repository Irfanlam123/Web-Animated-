// CursorTrail.jsx
import React, { useEffect } from "react";
import { useTrail, animated } from "@react-spring/web";

const fast = { tension: 1200, friction: 40 };
const slow = { mass: 10, tension: 200, friction: 50 };

const trans = (x, y) =>
  `translate3d(${x}px, ${y}px, 0) translate3d(-50%, -50%, 0)`;

const CursorTrail = () => {
  const colors = [
    "bg-gradient-to-r from-blue-500 to-purple-500",
    "bg-gradient-to-r from-pink-500 to-rose-500",
    "bg-gradient-to-r from-green-400 to-teal-400",
  ];

  // Initialize the trail off-screen
  const [trail, api] = useTrail(3, (i) => ({
    xy: [-200, -200],
    config: i === 0 ? fast : slow,
  }));

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      api.start({ xy: [clientX, clientY] });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [api]);

  return (
    <>
      {/* Gooey SVG Filter */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="30" />
          <feColorMatrix
            in="blur"
            values="1 0 0 0 0 
                    0 1 0 0 0 
                    0 0 1 0 0 
                    0 0 0 30 -7"
          />
        </filter>
      </svg>

      {/* Trail Elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ filter: "url(#goo)", zIndex: 50 }}
      >
        {trail.map((style, index) => (
          <animated.div
            key={index}
            style={{
              transform: style.xy.to((x, y) => trans(x, y)),
              willChange: "transform, opacity",
            }}
            className={`w-10 h-10 rounded-full absolute ${
              colors[index % colors.length]
            } opacity-90`}
          />
        ))}
      </div>
    </>
  );
};

export default CursorTrail;
