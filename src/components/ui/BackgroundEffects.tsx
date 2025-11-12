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

      {/* Dynamic moving lighting orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/4 rounded-full blur-3xl"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.2, 0.8, 1],
          opacity: [0.3, 0.6, 0.2, 0.3],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 100, -40, 0],
          scale: [1, 0.7, 1.3, 1],
          opacity: [0.2, 0.5, 0.3, 0.2],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-secondary/4 rounded-full blur-2xl"
        animate={{
          x: [0, 60, -90, 0],
          y: [0, -70, 50, 0],
          scale: [1, 1.4, 0.6, 1],
          opacity: [0.4, 0.2, 0.7, 0.4],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8,
        }}
      />

      {/* Floating energy particles */}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={`energy-${i}`}
          className="absolute w-2 h-2 bg-primary/60 rounded-full blur-sm"
          style={{
            left: `${20 + i * 10}%`,
            top: `${30 + i * 5}%`,
          }}
          animate={{
            x: [0, Math.sin(i) * 200, 0],
            y: [0, Math.cos(i) * 150, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Futuristic Circuit Grid */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(120, 119, 198, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120, 119, 198, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
        animate={{
          backgroundPosition: ["0px 0px", "50px 50px"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Morphing Geometric Shapes */}
      <motion.div
        className="absolute top-1/6 left-1/6 w-32 h-32 border-2 border-primary/20"
        animate={{
          rotate: [0, 90, 180, 270, 360],
          borderRadius: ["0%", "25%", "50%", "25%", "0%"],
          scale: [1, 1.2, 0.8, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        }}
      />
      <motion.div
        className="absolute bottom-1/6 right-1/6 w-24 h-24 border border-accent/30"
        animate={{
          rotate: [360, 270, 180, 90, 0],
          scale: [0.8, 1.3, 0.9, 1, 0.8],
          opacity: [0.3, 0.7, 0.4, 0.6, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
      />

      {/* Digital Data Streams */}
      {Array.from({ length: 5 }, (_, i) => (
        <motion.div
          key={`data-stream-${i}`}
          className="absolute w-px bg-gradient-to-b from-primary/40 via-accent/20 to-transparent"
          style={{
            height: `${20 + i * 15}%`,
            left: `${15 + i * 15}%`,
            top: `${10 + i * 10}%`,
          }}
          animate={{
            height: [`${20 + i * 15}%`, `${40 + i * 15}%`, `${20 + i * 15}%`],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Neural Network Nodes */}
      {Array.from({ length: 12 }, (_, i) => (
        <motion.div
          key={`node-${i}`}
          className="absolute w-3 h-3 bg-primary/30 rounded-full"
          style={{
            left: `${10 + (i % 4) * 20}%`,
            top: `${15 + Math.floor(i / 4) * 20}%`,
          }}
          animate={{
            scale: [0.5, 1.5, 0.5],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 6 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Quantum Field Effect */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(120, 119, 198, 0.05) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 70%, rgba(167, 139, 250, 0.08) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 80%, rgba(120, 119, 198, 0.06) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 30%, rgba(120, 119, 198, 0.05) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Pulsing light beams */}
      <motion.div
        className="absolute top-0 left-1/3 w-1 h-full bg-gradient-to-b from-primary/20 via-transparent to-transparent"
        animate={{
          opacity: [0.1, 0.4, 0.1],
          scaleX: [0.5, 1.5, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-accent/15 via-transparent to-transparent"
        animate={{
          opacity: [0.05, 0.3, 0.05],
          scaleX: [1, 0.3, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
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
