"use client";

import { motion, useScroll, useVelocity } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Lightbulb,
  Award,
  Users,
  Target,
  Code,
  Palette,
  UserPlus,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const iconMap: Record<string, any> = {
  Lightbulb,
  Award,
  Users,
  Target,
  Code,
  Palette,
  UserPlus,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
};

interface PageSectionProps {
  section: {
    id: string;
    type:
      | "hero"
      | "features"
      | "content"
      | "cards"
      | "contact"
      | "testimonials";
    title?: string;
    subtitle?: string;
    content?: string;
    image?: string;
    cta?: {
      text: string;
      href: string;
      variant?: "default" | "outline" | "secondary";
    };
    items?: Array<{
      id: string;
      title: string;
      description: string;
      image?: string;
      icon?: string;
      link?: string;
    }>;
  };
  index: number;
}

export function PageSection({ section, index }: PageSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cardTransforms, setCardTransforms] = useState<
    Record<string, { rotateX: number; rotateY: number; scale: number }>
  >({});

  // Track scroll velocity for dynamic animations
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const [scrollSpeed, setScrollSpeed] = useState(0);

  useEffect(() => {
    return scrollVelocity.on("change", (latest) => {
      setScrollSpeed(Math.abs(latest));
    });
  }, [scrollVelocity]);

  // Adjust animation speed based on scroll velocity
  const getAnimationDuration = (baseDuration: number) => {
    const speedMultiplier = Math.min(scrollSpeed / 1000, 2); // Max 2x speed
    return Math.max(baseDuration * (1 - speedMultiplier * 0.5), 0.2); // Min 0.2s
  };

  const getAnimationDelay = (baseDelay: number) => {
    const speedMultiplier = Math.min(scrollSpeed / 1000, 2);
    return Math.max(baseDelay * (1 - speedMultiplier * 0.3), 0); // Reduce delays when scrolling fast
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const renderHero = () => (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative py-32 md:py-40 overflow-hidden"
    >
      {/* Background gradient with subtle parallax */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10"
      />
      {/* Subtle pattern overlay with parallax */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,119,198,0.1),transparent_50%)]"
      />

      <div className="container relative">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-8"
          >
            {section.subtitle && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium bg-primary/20 text-primary border-primary/30 hover:bg-primary/30 transition-colors"
                >
                  {section.subtitle}
                </Badge>
              </motion.div>
            )}
            {section.title && (
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[0.9] bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent px-2 sm:px-4 max-w-full break-words text-center"
              >
                {section.title}
              </motion.h1>
            )}
            {section.content && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2 sm:px-4 text-center"
              >
                {section.content}
              </motion.p>
            )}
            {section.cta && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="pt-4"
              >
                <Button
                  size="lg"
                  variant={section.cta.variant || "default"}
                  asChild
                  className="px-10 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href={section.cta.href}>{section.cta.text}</Link>
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );

  const renderFeatures = () => (
    <section className="py-32 md:py-40 bg-gradient-to-b from-muted/20 to-background">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: getAnimationDuration(0.8) }}
          className="text-center mb-24"
        >
          {section.title && (
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent px-4">
              {section.title}
            </h2>
          )}
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-16">
          {section.items?.map((item, itemIndex) => {
            const Icon = item.icon ? iconMap[item.icon] : null;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 30, scale: 0.9 }
                }
                transition={{
                  duration: getAnimationDuration(0.8),
                  delay: getAnimationDelay(itemIndex * 0.15),
                  ease: "easeOut",
                }}
                className="group"
              >
                <Card className="h-full text-center border-0 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/3 hover:shadow-[0_0_30px_rgba(120,119,198,0.15)] transition-all duration-300 hover:-translate-y-0.5 p-8 rounded-3xl">
                  <CardHeader className="pb-8">
                    {Icon && (
                      <motion.div
                        className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-primary/20 transition-shadow duration-300"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Icon className="h-12 w-12 text-primary" />
                      </motion.div>
                    )}
                    <CardTitle className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors duration-300 mb-4">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-base leading-relaxed text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );

  const renderContent = () => (
    <section className="py-20">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {section.title && (
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {section.title}
            </h2>
          )}
          {section.content && (
            <p className="text-lg text-muted-foreground leading-relaxed">
              {section.content}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );

  const renderCards = () => {
    const handleMouseMove = (
      e: React.MouseEvent<HTMLDivElement>,
      cardId: string
    ) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const rotateX = (mouseY - centerY) / 10;
      const rotateY = (mouseX - centerX) / 10;
      const scale = 1.02;

      setCardTransforms((prev) => ({
        ...prev,
        [cardId]: { rotateX: -rotateX, rotateY, scale },
      }));
    };

    const handleMouseLeave = (cardId: string) => {
      setCardTransforms((prev) => ({
        ...prev,
        [cardId]: { rotateX: 0, rotateY: 0, scale: 1 },
      }));
    };

    return (
      <section className="py-32 md:py-40 bg-gradient-to-b from-background to-muted/10">
        <div className="container">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            {section.title && (
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent px-4">
                {section.title}
              </h2>
            )}
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-16">
            {section.items?.map((item, itemIndex) => {
              const transform = cardTransforms[item.id] || {
                rotateX: 0,
                rotateY: 0,
                scale: 1,
              };
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 30, scale: 0.9 }
                  }
                  transition={{
                    duration: getAnimationDuration(0.8),
                    delay: getAnimationDelay(itemIndex * 0.15),
                    ease: "easeOut",
                  }}
                  className="group"
                  style={{
                    transform: `translate(${
                      mousePosition.x * (2 + itemIndex * 0.5)
                    }px, ${mousePosition.y * (2 + itemIndex * 0.5)}px)`,
                  }}
                  onMouseMove={(e) => handleMouseMove(e, item.id)}
                  onMouseLeave={() => handleMouseLeave(item.id)}
                >
                  <motion.div
                    animate={{
                      rotateX: transform.rotateX,
                      rotateY: transform.rotateY,
                      scale: transform.scale,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    style={{
                      transformStyle: "preserve-3d",
                      perspective: "1000px",
                    }}
                  >
                    <Card className="h-full border-0 bg-card/30 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/2 hover:shadow-[0_0_25px_rgba(120,119,198,0.12)] transition-all duration-300 hover:-translate-y-0.5 p-8 rounded-3xl cursor-pointer">
                      <CardHeader className="pb-6">
                        <CardTitle className="flex items-start justify-between text-xl md:text-2xl mb-4">
                          <span className="group-hover:text-primary transition-colors duration-300">
                            {item.title}
                          </span>
                          {item.link && (
                            <motion.div
                              whileHover={{ x: 5 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <ArrowRight className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                            </motion.div>
                          )}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <CardDescription className="text-base leading-relaxed mb-8 text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                          {item.description}
                        </CardDescription>
                        {item.link && (
                          <Button
                            variant="outline"
                            size="default"
                            asChild
                            className="group-hover:border-primary group-hover:text-primary transition-colors duration-300 px-6 py-3"
                          >
                            <Link href={item.link}>Learn More</Link>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  const renderContact = () => (
    <section className="py-32 md:py-40 bg-gradient-to-b from-background to-muted/5">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-20">
            {section.title && (
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                {section.title}
              </h2>
            )}
            {section.content && (
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {section.content}
              </p>
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="border-0 bg-card/50 backdrop-blur-sm shadow-2xl">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl font-bold">
                    Send us a message
                  </CardTitle>
                  <CardDescription className="text-base">
                    We'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      className="space-y-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                    >
                      <motion.label
                        className="text-sm font-semibold text-foreground/90 tracking-wide uppercase"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        Name
                      </motion.label>
                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Input
                          placeholder="Your full name"
                          className="h-12 bg-background/80 dark:bg-background/60 border-2 border-muted/50 focus:border-primary/60 hover:border-primary/40 transition-all duration-300 rounded-xl px-4 text-base shadow-sm hover:shadow-md focus:shadow-lg backdrop-blur-sm"
                        />
                      </motion.div>
                    </motion.div>
                    <motion.div
                      className="space-y-3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <motion.label
                        className="text-sm font-semibold text-foreground/90 tracking-wide uppercase"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        Email
                      </motion.label>
                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          className="h-12 bg-background/80 dark:bg-background/60 border-2 border-muted/50 focus:border-primary/60 hover:border-primary/40 transition-all duration-300 rounded-xl px-4 text-base shadow-sm hover:shadow-md focus:shadow-lg backdrop-blur-sm"
                        />
                      </motion.div>
                    </motion.div>
                  </div>
                  <motion.div
                    className="space-y-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <motion.label
                      className="text-sm font-semibold text-foreground/90 tracking-wide uppercase"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      Company
                    </motion.label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Input
                        placeholder="Your company name"
                        className="h-12 bg-background/80 dark:bg-background/60 border-2 border-muted/50 focus:border-primary/60 hover:border-primary/40 transition-all duration-300 rounded-xl px-4 text-base shadow-sm hover:shadow-md focus:shadow-lg backdrop-blur-sm"
                      />
                    </motion.div>
                  </motion.div>
                  <motion.div
                    className="space-y-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <motion.label
                      className="text-sm font-semibold text-foreground/90 tracking-wide uppercase"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      Interest
                    </motion.label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Select>
                        <SelectTrigger className="h-12 bg-background/80 dark:bg-background/60 border-2 border-muted/50 focus:border-primary/60 hover:border-primary/40 transition-all duration-300 rounded-xl px-4 text-base shadow-sm hover:shadow-md focus:shadow-lg backdrop-blur-sm">
                          <SelectValue placeholder="What brings you here?" />
                        </SelectTrigger>
                        <SelectContent className="bg-background/95 backdrop-blur-xl border-2 border-primary/20 rounded-xl">
                          <SelectItem
                            value="hire"
                            className="hover:bg-primary/10 focus:bg-primary/10 rounded-lg"
                          >
                            Hire Developers
                          </SelectItem>
                          <SelectItem
                            value="consulting"
                            className="hover:bg-primary/10 focus:bg-primary/10 rounded-lg"
                          >
                            Consulting Services
                          </SelectItem>
                          <SelectItem
                            value="development"
                            className="hover:bg-primary/10 focus:bg-primary/10 rounded-lg"
                          >
                            Custom Development
                          </SelectItem>
                          <SelectItem
                            value="general"
                            className="hover:bg-primary/10 focus:bg-primary/10 rounded-lg"
                          >
                            General Inquiry
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </motion.div>
                  </motion.div>
                  <motion.div
                    className="space-y-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <motion.label
                      className="text-sm font-semibold text-foreground/90 tracking-wide uppercase"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      Message
                    </motion.label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Textarea
                        placeholder="Tell us about your project, goals, and how we can help..."
                        rows={5}
                        className="bg-background/80 dark:bg-background/60 border-2 border-muted/50 focus:border-primary/60 hover:border-primary/40 transition-all duration-300 rounded-xl px-4 py-3 text-base shadow-sm hover:shadow-md focus:shadow-lg backdrop-blur-sm resize-none"
                      />
                    </motion.div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Button className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                        >
                          Send Message ✨
                        </motion.span>
                      </Button>
                    </motion.div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold mb-4">Get in touch</h3>
                <p className="text-muted-foreground mb-8">
                  Ready to transform your business? Let's discuss how we can
                  help you achieve your goals.
                </p>
              </div>

              <div className="space-y-6">
                <motion.div
                  className="flex items-start space-x-4 p-4 rounded-2xl bg-card/30 backdrop-blur-sm border border-muted/50 hover:bg-card/50 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-muted-foreground">
                      hello@nextevolvion.com
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-4 p-4 rounded-2xl bg-card/30 backdrop-blur-sm border border-muted/50 hover:bg-card/50 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-4 p-4 rounded-2xl bg-card/30 backdrop-blur-sm border border-muted/50 hover:bg-card/50 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Location</h4>
                    <p className="text-muted-foreground">San Francisco, CA</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );

  switch (section.type) {
    case "hero":
      return renderHero();
    case "features":
      return renderFeatures();
    case "content":
      return renderContent();
    case "cards":
      return renderCards();
    case "contact":
      return renderContact();
    default:
      return null;
  }
}
