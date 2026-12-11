"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function EditorialReveal({
  children,
  className,
  delay = 0,
}: EditorialRevealProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{
          duration: 0.78,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
