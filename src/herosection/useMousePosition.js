import { useState, useEffect, useRef } from "react";

// Smooth mouse position using requestAnimationFrame and linear interpolation
// Accepts optional smoothing factor (0 < smoothness <= 1). Higher = faster.
const useMousePosition = (smoothness = 0.1) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      // If this is the first move, snap current to target to avoid initial jump
      if (current.current.x === 0 && current.current.y === 0) {
        current.current.x = target.current.x;
        current.current.y = target.current.y;
        setPosition({ x: current.current.x, y: current.current.y });
      }
    };

    const animate = () => {
      const cx = current.current.x + (target.current.x - current.current.x) * smoothness;
      const cy = current.current.y + (target.current.y - current.current.y) * smoothness;
      current.current.x = cx;
      current.current.y = cy;

      // Update state on every frame for smoother tracking
      setPosition({ x: cx, y: cy });

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [smoothness]);

  return position;
};

export default useMousePosition;
