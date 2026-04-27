import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/component/lightheader";
import Navbar from "@/component/Navbar";
import ParticlesBackground from "../component/MoleculeBackground";
import { Toaster } from "react-hot-toast";
import HollywoodToaster from "@/component/HollywoodToaster";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
  description: "The Hub for Every Dev Event You Mustn't Miss",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >

        <Navbar/>

        <div className="min-h-screen inset-0 top-0 z-[-1] absolute">
         <ParticlesBackground />
            <LightRays 
            className=""
            raysOrigin="top-center-offset"
            raysColor="#5dfeca"
            raysSpeed={0.5}
            rayLength={1.4}
            followMouse={true}
            mouseInfluence={0.02}
            noiseAmount={0.0}
            distortion={0.01}/>
        </div>
        <HollywoodToaster/>
        {children}
      </body>
    </html>
  );
}
