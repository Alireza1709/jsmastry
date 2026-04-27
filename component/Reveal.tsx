'use client'

import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

interface RevealProps {
  width?: string;
  children: React.ReactNode;
  head?: boolean;
  height?: boolean;
}

const Reveal: React.FC<RevealProps> = ({ width, children, head, height }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false });


  const mainControls = useAnimation();
  const slideControls = useAnimation();

  useEffect(() => {
    if (inView) {
      mainControls.start("visible");
      slideControls.start("visible");
    }
  }, [inView, mainControls, slideControls]);

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        overflow: head ? "visible" : "hidden",
        width: width,
        height: height ? "100%" : undefined,
      }}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: head ? -75 : 20 },
          visible: { opacity: 1, y: 0 },
        }}
        style={{
          height: height ? "100%" : undefined,
          padding: '3px'
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.8, delay: 0.35 }}
      >
        {children}
      </motion.div>
      {!head && (
        <motion.div
          variants={{ 
            hidden: { right: 0 }, 
            visible: { right: "100%" } 
          }}
          initial="hidden"
          animate={slideControls}
          transition={{ duration: 0.5, ease: "easeIn" }}
          style={{
            position: "absolute",
            top: 4,
            bottom: 4,
            left: 0,
            right: 0,
            zIndex: 20,
          }}
        />
      )}
    </div>
  );
};

export default Reveal;