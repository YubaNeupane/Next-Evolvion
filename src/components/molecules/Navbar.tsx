"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Users,
  Package,
  Wrench,
  Briefcase,
  FileText,
  Newspaper,
  Mail,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: Users },
  { name: "Products", href: "/products", icon: Package },
  { name: "Services", href: "/services", icon: Wrench },
  { name: "Careers", href: "/careers", icon: Briefcase },
  { name: "Case Studies", href: "/case-studies", icon: FileText },
  { name: "Blog", href: "/blog", icon: Newspaper },
  { name: "Contact", href: "/contact", icon: Mail },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/40 backdrop-blur-xl supports-[backdrop-filter]:bg-background/30">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <motion.span
            className="text-xl font-bold bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Next Evolvion
          </motion.span>
          <motion.div
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Sparkles className="h-4 w-4 text-primary" />
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`relative text-sm font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                pathname === item.href
                  ? "text-primary bg-primary/10 shadow-sm"
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              {item.name}
              {pathname === item.href && (
                <motion.div
                  layoutId="navbar-active"
                  className="absolute inset-0 bg-primary/10 rounded-lg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA Button and Theme Toggle */}
        <div className="hidden md:flex items-center space-x-2">
          <ThemeToggle />
          <Button asChild>
            <Link href="/careers">Hire Developers</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center space-x-2">
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative w-10 h-10 rounded-full hover:bg-primary/10 transition-colors"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-5 w-5 text-primary" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0, rotate: 90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[320px] sm:w-[380px] bg-background/98 backdrop-blur-xl border-l border-primary/30 px-4"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="flex items-center justify-center mb-6 px-6 py-4 rounded-t-2xl bg-gradient-to-r from-primary/5 to-accent/5 border-b border-primary/10"
                >
                  <div className="flex items-center space-x-3">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.4, delay: 0.2, type: "spring" }}
                    >
                      <Sparkles className="h-7 w-7 text-primary" />
                    </motion.div>
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                      className="text-xl font-bold text-foreground"
                    >
                      Next Evolvion
                    </motion.span>
                  </div>
                </motion.div>

                {/* Navigation Items */}
                <nav className="flex-1">
                  <div className="space-y-2">
                    {navItems.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: index * 0.1,
                            ease: "easeOut",
                          }}
                        >
                          <Link
                            href={item.href}
                            className={`group flex items-center space-x-4 py-3 px-4 rounded-2xl transition-all duration-300 border ${
                              pathname === item.href
                                ? "bg-primary/15 shadow-lg shadow-primary/10 border-primary/30"
                                : "hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/5 border-transparent hover:border-primary/20"
                            }`}
                            onClick={() => setIsOpen(false)}
                          >
                            <div
                              className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                                pathname === item.href
                                  ? "bg-primary/25"
                                  : "bg-primary/10 group-hover:bg-primary/20"
                              }`}
                            >
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <span
                                className={`text-lg font-medium transition-colors ${
                                  pathname === item.href
                                    ? "text-primary font-semibold"
                                    : "group-hover:text-primary"
                                }`}
                              >
                                {item.name}
                              </span>
                              {pathname === item.href && (
                                <div className="text-xs text-primary/70 mt-1">
                                  Current Page
                                </div>
                              )}
                            </div>
                            <motion.div
                              className={`transition-opacity ${
                                pathname === item.href
                                  ? "opacity-100"
                                  : "opacity-0 group-hover:opacity-100"
                              }`}
                              initial={{ x: -10 }}
                              whileHover={{ x: 0 }}
                            >
                              <Sparkles className="h-4 w-4 text-primary" />
                            </motion.div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </nav>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="mt-8"
                >
                  <Button
                    asChild
                    className="w-full py-3 text-base font-semibold shadow-lg hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                  >
                    <Link href="/careers" onClick={() => setIsOpen(false)}>
                      <Sparkles className="h-5 w-5 mr-2" />
                      Hire Developers
                    </Link>
                  </Button>
                </motion.div>

                {/* Footer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 1 }}
                  className="mt-8 pt-6 border-t border-primary/10"
                >
                  <p className="text-sm text-muted-foreground text-center">
                    Empowering the Future of Software Innovation
                  </p>
                </motion.div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
