"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";

import { navLinks } from "@/lib/siteData";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const [isDarkBg, setIsDarkBg] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const headerHeight = 100;
      
      // Get the element at the scroll position
      const element = document.elementFromPoint(
        window.innerWidth / 2,
        headerHeight
      );
      
      if (!element) return;
      
      // Check background color of the element or its closest parent
      const bgColor = window.getComputedStyle(element).backgroundColor;
      
      // Determine if background is light or dark
      // Light colors: white, light gray, light blue, etc.
      // Parse RGB values
      const rgbMatch = bgColor.match(/\d+/g);
      if (rgbMatch && rgbMatch.length >= 3) {
        const r = parseInt(rgbMatch[0]);
        const g = parseInt(rgbMatch[1]);
        const b = parseInt(rgbMatch[2]);
        
        // Calculate luminance using relative luminance formula
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        
        // If luminance > 0.5, background is light (use dark text)
        setIsDarkBg(luminance < 0.5);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textColorClass = isDarkBg ? "text-white" : "text-gray-900";
  const borderColorClass = isDarkBg ? "hover:border-primary" : "hover:border-primary";
  const buttonBorderClass = isDarkBg ? "border-white text-white" : "border-gray-900 text-gray-900";
  const buttonHoverClass = isDarkBg ? "hover:bg-white hover:text-primary" : "hover:bg-gray-900 hover:text-white";

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 inset-x-0 z-50 bg-transparent"
    >
      <div className="mx-auto flex h-16 sm:h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10">
        <Link href="#" className="flex items-center flex-shrink-0 h-full">
          <BrandLogo className="h-14 sm:h-16 md:h-20 w-auto" width={320} height={100} />
        </Link>

        <nav className="hidden items-center gap-6 lg:gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm md:text-base font-medium transition-colors duration-200 border-b-2 border-transparent ${textColorClass} hover:text-primary ${borderColorClass}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                className={`md:hidden rounded-lg border ${buttonBorderClass} ${buttonHoverClass}`}
              />
            }
          >
            <Menu className="size-5 sm:size-6" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="border-l border-white/20 bg-black/40 backdrop-blur-md w-full sm:w-80"
          >
            <SheetHeader className="border-b border-white/20 pb-4">
              <SheetTitle className="text-left">
                <BrandLogo className="h-12 sm:h-14 w-auto" width={280} height={90} />
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-1 px-2 sm:px-3 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm sm:text-base font-medium text-white hover:text-primary border-b-2 border-transparent hover:border-primary transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
