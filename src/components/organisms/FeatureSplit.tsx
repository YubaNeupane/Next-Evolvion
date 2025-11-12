"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Users, Zap, Globe, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Users,
  Zap,
  Globe,
};

interface FeatureSplitProps {
  iconName: string;
  title: string;
  description: string;
  image?: string;
  reverse?: boolean;
  index: number;
}

export function FeatureSplit({
  iconName,
  title,
  description,
  image,
  reverse = false,
  index,
}: FeatureSplitProps) {
  const Icon = iconMap[iconName] || Brain;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`py-20 ${reverse ? "bg-muted/30" : "bg-background"}`}
    >
      <div className="container px-4">
        <div
          className={`grid lg:grid-cols-2 gap-12 items-center ${
            reverse ? "lg:flex-row-reverse" : ""
          }`}
        >
          {/* Content */}
          <div className={reverse ? "lg:order-2" : "lg:order-1"}>
            <motion.div
              initial={{ opacity: 0, x: reverse ? 50 : -50 }}
              animate={
                isInView
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: reverse ? 50 : -50 }
              }
              transition={{ duration: 0.8, delay: index * 0.2 + 0.2 }}
            >
              <div className="flex items-center mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-3 bg-primary/10 rounded-lg mr-4"
                >
                  <Icon className="h-8 w-8 text-primary" />
                </motion.div>
                <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-8 max-w-md">
                {description}
              </p>
            </motion.div>
          </div>

          {/* Image/Visual */}
          <div className={reverse ? "lg:order-1" : "lg:order-2"}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
              }
              transition={{ duration: 0.8, delay: index * 0.2 + 0.4 }}
              className="relative"
            >
              {image ? (
                <img
                  src={image}
                  alt={title}
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
              ) : (
                <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Icon className="h-24 w-24 text-primary/50" />
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
