"use client";

import Image from "next/image";
import Link from "next/link";
import { Federo } from "next/font/google";
import { useState, useEffect } from "react";

const federo = Federo({
  weight: "400",
  subsets: ["latin"],
});

export default function PhotographyPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "/media/uncharted-photography/Apartment.PNG",
    "/media/uncharted-photography/Clock.JPG",
    "/media/uncharted-photography/DSC_0136.JPG",
    "/media/uncharted-photography/DSC_0137.JPG",
    "/media/uncharted-photography/DSC_0142.JPG",
    "/media/uncharted-photography/DSC_0143.JPG",
    "/media/uncharted-photography/DSC_0146.JPG",
    "/media/uncharted-photography/DSC_0149.JPG",
    "/media/uncharted-photography/DSC_0150.JPG",
    "/media/uncharted-photography/DSC_0154.JPG",
    "/media/uncharted-photography/DSC_0157.JPG",
    "/media/uncharted-photography/DSC_0165.JPG",
    "/media/uncharted-photography/DSC_0176.JPG",
    "/media/uncharted-photography/DSC_0177.JPG",
    "/media/uncharted-photography/DSC_0178.JPG",
    "/media/uncharted-photography/DSC_0182.JPG",
    "/media/uncharted-photography/DSC_0186.JPG",
    "/media/uncharted-photography/DSC_0191.JPG",
    "/media/uncharted-photography/DSC_0195.JPG",
    "/media/uncharted-photography/DSC_0196.JPG",
    "/media/uncharted-photography/DSC_0199.JPG",
    "/media/uncharted-photography/Erica and Steve.JPG",
    "/media/uncharted-photography/Erin's Tree.JPG",
    "/media/uncharted-photography/Jekyll Oak.JPG",
    "/media/uncharted-photography/Jekyll.Wide.Angle.JPG",
    "/media/uncharted-photography/Jekyll.jpg",
    "/media/uncharted-photography/Kisses.JPG",
    "/media/uncharted-photography/LOLSSI.JPG",
    "/media/uncharted-photography/Lindy.jpg",
    "/media/uncharted-photography/Mayor of SSI.JPG",
    "/media/uncharted-photography/Palm.JPG",
    "/media/uncharted-photography/Sane Net.JPG",
    "/media/uncharted-photography/saint-simons-tree.jpg",
    "/media/uncharted-photography/ssi-pier.jpg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className={`relative w-full min-h-[100dvh] flex-grow flex flex-col items-center py-16 px-4 md:py-24 ${federo.className}`}>
      <video 
        src="/media/photography-bg.mp4" 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="fixed top-0 left-0 w-screen h-screen object-cover -z-10" 
      />
      
      <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl max-w-5xl mx-auto md:p-12 space-y-8 text-[#EAD6B8] w-full">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-[#EAD6B8] mb-6">
            Photography Portfolio
          </h1>
          <div className="w-24 h-1 bg-neon-green mx-auto rounded"></div>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Capturing the moments that matter. Explore a selection of our recent photography work from live events, weddings, and portrait sessions.
          </p>
          <div className="mt-8">
            <Link 
              href="/booking?service=Photography%20Session" 
              className="inline-block px-10 py-4 bg-siren-red text-white text-lg font-serif font-bold tracking-wide rounded-sm shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:bg-neon-green hover:text-deep-ocean hover:shadow-[0_0_20px_rgba(57,255,20,0.6)] transition-all duration-300 hover:scale-105"
            >
              Book a Photography Session
            </Link>
          </div>
        </div>
        
        <div className="relative w-full h-[400px] md:h-[600px] lg:h-[700px] rounded-lg overflow-hidden border border-white/10 hover:border-sky-300/50 hover:shadow-[0_0_25px_rgba(186,230,253,0.3)] transition-all duration-500 bg-black/50 group">
          {images.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={`Uncharted Photography ${index + 1}`}
              fill
              className={`object-contain transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index === 0}
            />
          ))}
        </div>
        
        <div className="flex justify-center items-center space-x-2 pt-2">
           <span className="text-sm tracking-widest uppercase text-[#EAD6B8]/60">
             {currentIndex + 1} / {images.length}
           </span>
        </div>
      </div>
    </div>
  );
}
