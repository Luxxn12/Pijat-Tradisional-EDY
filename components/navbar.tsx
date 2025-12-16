"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
    >
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-20 w-20 md:h-24 md:w-24">
                <Image
                  src="/logo.png"
                  alt="Logo Bima Advertising"
                  fill
                  className="object-contain"
                  priority
                  sizes="48px"
                />
              </div>
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden md:flex items-center gap-8"
          >
            <Link
              href="#tentang"
              className="text-foreground hover:text-primary transition-colors"
            >
              Tentang
            </Link>
            <Link
              href="#manfaat"
              className="text-foreground hover:text-primary transition-colors"
            >
              Manfaat
            </Link>
            <Link
              href="#layanan"
              className="text-foreground hover:text-primary transition-colors"
            >
              Layanan
            </Link>
            <Link
              href="#testimoni"
              className="text-foreground hover:text-primary transition-colors"
            >
              Testimoni
            </Link>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Link
                href="https://wa.me/6282333583768?text=Halo%20saya%20ingin%20booking%20pijat"
                className="flex items-center gap-2"
              >
                Booking
              </Link>
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-4">
                <Link
                  href="#tentang"
                  className="block py-2 text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Tentang
                </Link>
                <Link
                  href="#manfaat"
                  className="block py-2 text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Manfaat
                </Link>
                <Link
                  href="#layanan"
                  className="block py-2 text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Layanan
                </Link>
                <Link
                  href="#testimoni"
                  className="block py-2 text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Testimoni
                </Link>
                <Button
                  size="sm"
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <Link
                    href="https://wa.me/6282333583768?text=Halo%20saya%20ingin%20booking%20pijat"
                    className="flex items-center justify-center gap-2 w-full"
                  >
                    Booking
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
