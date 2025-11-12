"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const mockups = [
  {
    id: 1,
    title: "Digital Soft Solutions",
    image: "/mockup-1.png", // Placeholder
    description: "Next-generation software intelligence",
  },
  {
    id: 2,
    title: "AI-Powered Analytics",
    image: "/mockup-2.png", // Placeholder
    description: "Transform your data into insights",
  },
  {
    id: 3,
    title: "Cloud Infrastructure",
    image: "/mockup-3.png", // Placeholder
    description: "Scalable and secure cloud solutions",
  },
];

export function HeroWithMockup() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<
    Array<{ id: number; left: string; top: string; delay: number }>
  >([]);

  useEffect(() => {
    // Generate particles only on client side to avoid hydration mismatch
    const generatedParticles = [...Array(20)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
    }));
    setParticles(generatedParticles);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-x-hidden bg-gradient-to-br from-background via-background to-primary/10">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute w-1 h-1 bg-primary/20 rounded-full"
              style={{
                left: particle.left,
                top: particle.top,
              }}
              animate={{
                y: [-20, -40, -20],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: particle.delay,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container relative z-10 px-4 py-20 w-full max-w-full overflow-hidden">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content - Always visible and centered */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center w-full max-w-2xl mx-auto lg:mx-0 lg:text-left"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4 sm:mb-6 leading-tight break-words">
              <span className="block sm:inline drop-shadow-lg">Welcome to</span>{" "}
              <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent block sm:inline drop-shadow-lg filter">
                Next Evolvion
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
              Empowering the Future of Software Innovation
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start max-w-xs sm:max-w-sm mx-auto lg:mx-0">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8"
              >
                <Link href="/products">Explore</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8"
              >
                <Link href="/careers">Hire</Link>
              </Button>
            </div>
          </motion.div>

          {/* Mockup Carousel - Hidden on small screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block w-full max-w-md mx-auto"
            style={{
              transform: `translate(${mousePosition.x * 0.5}px, ${
                mousePosition.y * 0.5
              }px)`,
            }}
          >
            <Carousel
              plugins={[
                Autoplay({
                  delay: 5000,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent>
                {mockups.map((mockup) => (
                  <CarouselItem key={mockup.id}>
                    <div className="relative">
                      {/* Parallax Layers */}
                      <motion.div
                        className="relative bg-gradient-to-br from-card to-muted rounded-2xl p-8 shadow-2xl"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        style={{
                          transform: `translate(${mousePosition.x * 0.2}px, ${
                            mousePosition.y * 0.2
                          }px)`,
                        }}
                      >
                        <div className="aspect-square bg-muted/50 rounded-xl flex items-center justify-center mb-4">
                          <div className="text-6xl">📱</div>{" "}
                          {/* Placeholder for mockup image */}
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                          {mockup.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {mockup.description}
                        </p>
                      </motion.div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
