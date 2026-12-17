import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let hover = false;
    const cursor = cursorRef.current;
    if (!cursor) return;

    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };

    const setCursorX = gsap.quickSetter(cursor, "x", "px");
    const setCursorY = gsap.quickSetter(cursor, "y", "px");

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };
    document.addEventListener("mousemove", onMouseMove, { passive: true });

    let animFrameId: number;
    const loop = () => {
      if (!hover) {
        const delay = 5;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        setCursorX(cursorPos.x);
        setCursorY(cursorPos.y);
      }
      animFrameId = requestAnimationFrame(loop);
    };
    animFrameId = requestAnimationFrame(loop);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();

      if (target.dataset.cursor === "icons") {
        cursor.classList.add("cursor-icons");
        setCursorX(rect.left);
        setCursorY(rect.top);
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hover = true;
      }
      if (target.dataset.cursor === "disable") {
        cursor.classList.add("cursor-disable");
      }
    };

    const onMouseOut = () => {
      cursor.classList.remove("cursor-disable", "cursor-icons");
      hover = false;
    };

    const interactiveElements = document.querySelectorAll("[data-cursor]");
    interactiveElements.forEach((item) => {
      item.addEventListener("mouseover", onMouseOver as EventListener);
      item.addEventListener("mouseout", onMouseOut);
    });

    return () => {
      cancelAnimationFrame(animFrameId);
      document.removeEventListener("mousemove", onMouseMove);
      interactiveElements.forEach((item) => {
        item.removeEventListener("mouseover", onMouseOver as EventListener);
        item.removeEventListener("mouseout", onMouseOut);
      });
    };
  }, []);

  return (
    <div className="cursor-main" ref={cursorRef}>
      <svg viewBox="0 0 100 100" className="cursor-svg">
        <path d="M 30,30 L 50,30 A 20,20 0 0 1 50,70 L 30,70 Z" />
        <line x1="15" y1="40" x2="30" y2="40" />
        <line x1="15" y1="60" x2="30" y2="60" />
        <line x1="70" y1="50" x2="85" y2="50" />
      </svg>
    </div>
  );
};

export default Cursor;
