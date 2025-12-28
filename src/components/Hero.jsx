import { useEffect, useState } from "react";
import girlCoderImage from '../assets/girlcoder.png';

function Hero() {
  const text = "Hi, I'm Janhvi Wadhwa";
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 120);
      return () => clearTimeout(timeout);
    } else {
      setTimeout(() => {
        setDisplayText("");
        setIndex(0);
      }, 2000);
    }
  }, [index, text]);

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-image">
          <img 
            src={girlCoderImage} 
            alt="Janhvi Wadhwa - Developer" 
            className="coder-image"
          />
        </div>
        
        <div className="hero-content">
          {/* Added container for typing text */}
          <div className="typing-container">
            <h1 className="typing">{displayText}</h1>
          </div>
         
          <div className="hero-buttons">
            <a href="#projects" className="btn">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;