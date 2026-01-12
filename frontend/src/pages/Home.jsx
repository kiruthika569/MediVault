import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const NUM_PARTICLES = 55;

const Home = () => {
  const navigate = useNavigate();
  const containerRef = useRef();

  const handleGetStarted = () => {
    navigate('/login');
  };

  useEffect(() => {
    const container = containerRef.current;
    const particles = [];

    // Create particles
    for (let i = 0; i < NUM_PARTICLES; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      // Random initial position
      p.style.top = `${Math.random() * 100}%`;
      p.style.left = `${Math.random() * 100}%`;
      // Random size
      const size = Math.random() * 4 + 2;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.opacity = Math.random() * 0.6 + 0.4;
      container.appendChild(p);
      particles.push({ el: p, x: Math.random(), y: Math.random(), dx: Math.random()*0.5-0.25, dy: Math.random()*0.5-0.25 });
    }

    let animationFrame;
    const animate = () => {
      particles.forEach(p => {
        let top = parseFloat(p.el.style.top);
        let left = parseFloat(p.el.style.left);
        top += p.dy;
        left += p.dx;

        if (top < 0) top = 100;
        if (top > 100) top = 0;
        if (left < 0) left = 100;
        if (left > 100) left = 0;

        p.el.style.top = `${top}%`;
        p.el.style.left = `${left}%`;
      });
      animationFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="home-container" ref={containerRef}>
      <div className="content">
        <h1 className="title">MediVault</h1>
        <button className="get-started-btn" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Home;