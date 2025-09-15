// HeroSection.jsx
import React from "react";
import { motion } from "framer-motion";
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-container">
      <div className="angle-bg">
        <img 
          src="/your-marble-image.jpg" // Replace with marble background image path
          className="hero-marble"
          alt="Marble"
        />
      </div>
      <div className="hero-content">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-title"
        >
          <span className="outline-text">Neolith Ic</span>
          <span className="filled-text">onic Design</span>
        </motion.h1>
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="hero-btn"
        >
          Discover Neolith Iconic Design →
        </motion.button>
      </div>
      <footer className="hero-footer">
        <div>
          <span>NEWSLETTER</span>
        </div>
        <div>
          {/* Add social icons as needed */}
        </div>
      </footer>
    </section>
  );
}
