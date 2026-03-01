"use client";

import { motion } from "framer-motion";

export default function AnimationBlock({
  animationType,
}: {
  animationType: string;
}) {
  if (animationType === "bounce") {
    return (
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 1 }}
        className="w-16 h-16 bg-blue-500 rounded-full"
      />
    );
  }

  return null;
}