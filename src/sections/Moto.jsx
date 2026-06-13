import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./cssFiles/MotoCss.css";

function Moto() {
  const textRef = useRef(null);

 useEffect(() => {
  gsap.to(textRef.current, {
    x: "-50%",
    duration: 26,
    repeat: -1,
    ease: "none",
  });
}, []);

  return (
    <section className="motoCont">
      
  <div className="movingText" ref={textRef}>
    {Array(10).fill().map((_, i) => (
      <span key={i}>
         Online Tech Workshop only for Women | Creative Web Projects | Build Your Portfolio |
      </span>
    ))}
  </div>

    </section>
  );
}

export default Moto;