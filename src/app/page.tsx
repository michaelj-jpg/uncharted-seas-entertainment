import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[100dvh] overflow-hidden border-b border-white/5">
        <video 
          src="/media/main-bg.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute top-0 left-0 w-full h-full object-cover -z-10" 
        />
        {/* Optional overlay to ensure text is readable over the video */}
        <div className="absolute inset-0 bg-deep-ocean/50 -z-10"></div>
        
        <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12 min-h-[100dvh]">
          
          <div className="w-3/4 sm:w-1/2 relative z-10 flex justify-center">
            {/* Logo Image */}
            <div className="relative w-full aspect-square max-w-sm md:max-w-md group">
              <Image 
                src="/media/uncharted-seas-logo.png" 
                alt="Uncharted Seas Logo" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain transition-transform duration-700 group-hover:scale-105 drop-shadow-2xl"
                priority
              />
            </div>
            {/* Background ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-nautical-blue/30 blur-3xl -z-10 rounded-full"></div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10">
            <h1 className="text-5xl md:text-7xl text-white font-lavishly mb-6 leading-tight">
              Unforgettable Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">Entertainment</span>
            </h1>
            <p className="text-2xl md:text-3xl font-cookie text-white/90 mb-10 max-w-lg leading-relaxed drop-shadow-md">
              Experience the magic of Uncharted Seas. We bring world-class music, photography, and video production to your special events.
            </p>
            <Link 
              href="/booking" 
              className="px-10 py-4 bg-siren-red text-white text-lg font-serif font-bold tracking-wide rounded-sm shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:bg-neon-green hover:text-deep-ocean hover:shadow-[0_0_20px_rgba(57,255,20,0.6)] transition-all duration-300 hover:scale-105"
            >
              Book Us Now
            </Link>
          </div>
          
        </div>
      </section>

      <div className="relative overflow-hidden w-full">
        <video 
          src="/media/ocean-bg.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover -z-10" 
        />
        <div className="container mx-auto px-4 py-12 md:py-24 relative z-10">
          <div className="bg-[#020c1b]/70 backdrop-blur-sm border border-[#0a192f]/50 rounded-xl p-4 md:p-12 shadow-2xl">
        {/* Section A: The Voices Behind the Seas (Who We Are) */}
        <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl text-white font-cinzel text-center mb-16 drop-shadow-md">
            The Voices Behind the Seas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Siren */}
            <div className="flex flex-row md:flex-col items-center md:items-center text-left md:text-center group bg-black/20 md:bg-transparent p-4 md:p-0 rounded-xl">
              <div className="w-24 h-24 md:w-48 md:h-48 shrink-0 rounded-full overflow-hidden mr-6 md:mr-0 mb-0 md:mb-6 border-4 border-white/10 group-hover:border-siren-red transition-colors duration-500 relative">
                <Image src="/media/Manda05.jpg" alt="Siren" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-lavishly text-white mb-2 md:mb-4 group-hover:text-amber-400 transition-colors">Siren</h3>
                <p className="text-base md:text-xl text-white/80 font-cinzel leading-relaxed">
                  A lifelong local of Nahunta, Georgia, Siren is a soprano singer whose styles stretch from Evanescence and Whitney Houston to Gretchen Wilson. Her lifelong love of music ultimately led to the creation of Uncharted Seas Entertainment.
                </p>
              </div>
            </div>
            {/* Michael J */}
            <div className="flex flex-row md:flex-col items-center md:items-center text-left md:text-center group bg-black/20 md:bg-transparent p-4 md:p-0 rounded-xl">
              <div className="w-24 h-24 md:w-48 md:h-48 shrink-0 rounded-full overflow-hidden mr-6 md:mr-0 mb-0 md:mb-6 border-4 border-white/10 group-hover:border-siren-red transition-colors duration-500 relative">
                <Image src="/media/michael-j.JPG" alt="Michael J" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-[center_75%]" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-lavishly text-white mb-2 md:mb-4 group-hover:text-amber-400 transition-colors">Michael J</h3>
                <p className="text-base md:text-xl text-white/80 font-cinzel leading-relaxed">
                  A lifelong local of Brunswick, Georgia, Michael J is a high tenor vocalist whose range spans bands like Queen, Journey, and Rascal Flatts. He is an aspiring songwriter currently working on his own album of originals.
                </p>
              </div>
            </div>
            {/* The Duo */}
            <div className="flex flex-row md:flex-col items-center md:items-center text-left md:text-center group bg-black/20 md:bg-transparent p-4 md:p-0 rounded-xl">
              <div className="w-24 h-24 md:w-48 md:h-48 shrink-0 rounded-full overflow-hidden mr-6 md:mr-0 mb-0 md:mb-6 border-4 border-white/10 group-hover:border-siren-red transition-colors duration-500 relative bg-black">
                <Image src="/media/promo.png" alt="The Duo" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-lavishly text-white mb-2 md:mb-4 group-hover:text-amber-400 transition-colors">The Duo</h3>
                <p className="text-base md:text-xl text-white/80 font-cinzel leading-relaxed">
                  Meeting by chance at Randy KJ Coops Karaoke show, they discovered a shared love of music. They worked together to bring duets like "Don't You Wanna Stay," "Like I'm Gonna Lose You," and "Just Give Me A Reason" to audiences across southeast Georgia, forming the core of Uncharted Seas Entertainment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Section B: What We Bring to the Stage */}
        <section className="py-20 relative border-t border-white/5">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl text-white font-cinzel text-center mb-16 drop-shadow-md">
            What We Bring to the Stage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-black/40 border border-white/10 p-8 rounded-xl hover:bg-gradient-to-br hover:from-orange-600/80 hover:to-siren-red/80 transition-all duration-500 group">
              <h3 className="text-2xl text-white font-cinzel mb-4 group-hover:text-white">Live Vocal Performances</h3>
              <p className="text-white/70 group-hover:text-white/90">Experience professional vocal performances that elevate your event with a diverse range of genres and styles.</p>
            </div>
            <div className="bg-black/40 border border-white/10 p-8 rounded-xl hover:bg-gradient-to-br hover:from-orange-600/80 hover:to-siren-red/80 transition-all duration-500 group">
              <h3 className="text-2xl text-white font-cinzel mb-4 group-hover:text-white">Karaoke & Event Hosting</h3>
              <p className="text-white/70 group-hover:text-white/90">Engaging, energetic hosting and karaoke services that keep the crowd entertained and the party moving.</p>
            </div>
            <div className="bg-black/40 border border-white/10 p-8 rounded-xl hover:bg-gradient-to-br hover:from-orange-600/80 hover:to-siren-red/80 transition-all duration-500 group">
              <h3 className="text-2xl text-white font-cinzel mb-4 group-hover:text-white">Private Event Bookings</h3>
              <p className="text-white/70 group-hover:text-white/90">Tailored musical experiences for weddings, corporate events, and private parties to make your moments unforgettable.</p>
            </div>
          </div>
        </div>
      </section>

        {/* Section C: Catch Us Live */}
        <section className="py-24 relative border-t border-white/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-siren-red/10 via-transparent to-transparent -z-10 blur-3xl"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl text-white font-cinzel mb-8 drop-shadow-md">
            Catch Us Live
          </h2>
          <p className="text-xl text-white/80 font-cinzel mb-12 max-w-2xl mx-auto leading-relaxed">
            Don't miss our upcoming performances on <strong className="text-amber-400">July 18th (6:00 PM - 9:00 PM)</strong> and <strong className="text-amber-400">August 8th (6:00 PM - 9:00 PM)</strong>!
          </p>
          <Link 
            href="/booking" 
            className="inline-block px-12 py-5 bg-gradient-to-r from-orange-500 to-siren-red text-white text-xl font-serif font-bold tracking-wide rounded-sm shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.8)] transition-all duration-300 hover:scale-105"
          >
            Book Now
          </Link>
        </div>
          </section>
          </div>
        </div>
      </div>
    </div>
  );
}
