import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

function lerp(a, b, n) {
  return (1 - n) * a + n * b;
}

function getLocalPointerPos(e, rect) {
  let clientX = e.clientX;
  let clientY = e.clientY;
  if (e.touches && e.touches.length > 0) {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  }
  return { x: clientX - rect.left, y: clientY - rect.top };
}

function getMouseDistance(p1, p2) {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.hypot(dx, dy);
}

export default function ImageTrail({ items = [] }) {
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0 });
  const cacheMousePos = useRef({ x: 0, y: 0 });
  const imgIndex = useRef(0);
  const zIndexVal = useRef(1);
  const threshold = 80;

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mousePos.current = getLocalPointerPos(e, rect);
    };

    const initRender = (e) => {
      const rect = container.getBoundingClientRect();
      mousePos.current = getLocalPointerPos(e, rect);
      cacheMousePos.current = { ...mousePos.current };
      requestAnimationFrame(render);
      container.removeEventListener("mousemove", initRender);
      container.removeEventListener("touchmove", initRender);
    };

    container.addEventListener("mousemove", handlePointerMove);
    container.addEventListener("touchmove", handlePointerMove);
    container.addEventListener("mousemove", initRender);
    container.addEventListener("touchmove", initRender);

    const render = () => {
      const distance = getMouseDistance(mousePos.current, lastMousePos.current);
      cacheMousePos.current.x = lerp(cacheMousePos.current.x, mousePos.current.x, 0.1);
      cacheMousePos.current.y = lerp(cacheMousePos.current.y, mousePos.current.y, 0.1);

      if (distance > threshold) {
        showNextImage();
        lastMousePos.current = { ...mousePos.current };
      }

      requestAnimationFrame(render);
    };

    const showNextImage = () => {
      zIndexVal.current += 1;
      imgIndex.current = imgIndex.current < imagesRef.current.length - 1 ? imgIndex.current + 1 : 0;
      const img = imagesRef.current[imgIndex.current];

      gsap.killTweensOf(img);
      gsap.timeline()
        .fromTo(
          img,
          { opacity: 1, scale: 1, zIndex: zIndexVal.current, x: cacheMousePos.current.x - img.offsetWidth / 2, y: cacheMousePos.current.y - img.offsetHeight / 2 },
          { duration: 0.4, ease: "power1", x: mousePos.current.x - img.offsetWidth / 2, y: mousePos.current.y - img.offsetHeight / 2 }
        )
        .to(img, { duration: 0.4, ease: "power3", opacity: 0, scale: 0.2 }, 0.4);
    };

    return () => {
      container.removeEventListener("mousemove", handlePointerMove);
      container.removeEventListener("touchmove", handlePointerMove);
    };
  }, [items]);

  return (
    <div className="w-full h-full bg-white relative z-[100] overflow-visible" ref={containerRef}>
      {items.map((url, i) => (
        <div
          key={i}
          className="content__img w-[190px] aspect-[1.1] rounded-[15px] absolute top-0 left-0 opacity-0 overflow-hidden"
          ref={(el) => (imagesRef.current[i] = el)}
        >
          <div
            className="content__img-inner w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${url})` }}
          />
        </div>
      ))}
    </div>
  );
}
