"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function BackgroundEffects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      offset: number;
      scrollFactor: number;
    }>
  >([]);

  // Scroll-based lighting effects
  const { scrollYProgress, scrollY } = useScroll();
  const lightingOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.1, 0.3, 0.2, 0.4]
  );
  const lightingHue = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [280, 300, 320]
  ); // Purple to pink shift
  const ambientLight = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5, 0.8, 1],
    [0.05, 0.15, 0.1, 0.2, 0.08]
  );

  // Scroll-based particle movement
  const particleOffset = useTransform(scrollY, [0, 1000], [0, 50]);
  const particleRotation = useTransform(scrollY, [0, 2000], [0, 360]);

  useEffect(() => {
    // Generate floating particles
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 120; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 8 + 1,
          speed: Math.random() * 0.8 + 0.2,
          opacity: Math.random() * 0.6 + 0.03,
          offset: Math.random() * Math.PI * 2, // Random offset for animation
          scrollFactor: Math.random() * 0.5 + 0.1, // How much this particle responds to scroll
        });
      }
      setParticles(newParticles);
    };

    generateParticles();

    // Mouse tracking for interactive effects
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Scroll-based ambient lighting */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 20%, hsl(${lightingHue}, 25%, 8%, ${lightingOpacity}), transparent 50%),
                      radial-gradient(circle at 70% 80%, hsl(${lightingHue}, 20%, 12%, ${ambientLight}), transparent 40%)`,
        }}
      />

      {/* Floating particles */}
      {particles.map((particle) => {
        const scrollYValue = scrollY.get();
        const yOffset = (scrollYValue / 2000) * particle.scrollFactor * 100;
        const rotation = (scrollYValue / 3000) * particle.scrollFactor * 180;

        return (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-primary/30"
            style={{
              width: Math.max(particle.size, 2),
              height: Math.max(particle.size, 2),
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              transform: `translateY(${yOffset}px) rotate(${rotation}deg)`,
            }}
            animate={{
              y: [yOffset, yOffset - 20, yOffset],
              x: [0, Math.sin(particle.offset) * 12, 0],
              opacity: [
                particle.opacity * 0.8,
                particle.opacity * 1.5,
                particle.opacity * 0.8,
              ],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + particle.speed * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.id * 0.05,
            }}
          />
        );
      })}

      {/* Subtle interactive gradient orbs */}
      <motion.div
        className="absolute top-1/3 left-1/3 w-64 h-64 bg-primary/3 rounded-full blur-2xl"
        animate={{
          x: mousePosition.x * 20,
          y: mousePosition.y * 20,
        }}
        transition={{ type: "spring", stiffness: 30, damping: 25 }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-accent/3 rounded-full blur-2xl"
        animate={{
          x: mousePosition.x * -15,
          y: mousePosition.y * -15,
        }}
        transition={{ type: "spring", stiffness: 25, damping: 30 }}
      />

      {/* Scroll-responsive lighting overlays */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-primary/2 via-transparent to-accent/2"
        style={{ opacity: lightingOpacity }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg,
            hsl(${lightingHue}, 15%, 5%, ${ambientLight}) 0%,
            transparent 30%,
            hsl(${lightingHue}, 10%, 8%, ${lightingOpacity}) 70%,
            transparent 100%)`,
        }}
      />
    </div>
  );
}
