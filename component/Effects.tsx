"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ParticlesBackground = dynamic(
  () => import("./MoleculeBackground"),
  { ssr: false }
);

const LightRays = dynamic(
  () => import("./lightheader"),
  { ssr: false }
);

export default function Effects() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // 👇 بعد از LCP / idle
    const id = requestIdleCallback(() => {
      setShow(true);
    });

    return () => cancelIdleCallback(id);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 -z-10">
      <ParticlesBackground />
      <LightRays
        raysOrigin="top-center"
        raysColor="#5dfeca"
        raysSpeed={0.4}
        rayLength={1.2}
        followMouse={false}     // 👈 مهم
        mouseInfluence={0}
        noiseAmount={0}
        distortion={0}
      />
    </div>
  );
}
