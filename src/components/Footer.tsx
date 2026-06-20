import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="relative w-full mt-auto z-50 bg-black border-t border-white/10 py-3 px-6">
      <div className="w-full flex flex-row justify-between items-center text-sm">
        <p className="text-[#EAD6B8] pointer-events-auto">Designed & Built By</p>
        <p className="text-white/70 text-center">&copy; {currentYear} Uncharted Seas Entertainment. All rights reserved.</p>
        <a href="#" target="_blank" rel="noopener noreferrer" className="block relative h-8 w-24 pointer-events-auto">
          <Image 
            src="/media/crimson-leo.png" 
            alt="Crimson Leo Designs" 
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
          />
        </a>
      </div>
    </footer>
  );
}
