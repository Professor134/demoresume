import { useEffect, useState } from "react";

const Typewriter = ({ text, speed = 45 }) => {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text.charAt(index));
      index++;
      if (index === text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [speed, text]);

  return (
    <span>
      {Array.from(displayed).map((letter, index) => (
        <span key={`${letter}-${index}`} aria-hidden="true" className="hero-magnetic-letter magnetic-ripple-target" data-magnetic-character>
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </span>
  );
};

export default Typewriter;
