import PackageCard from "../../components/PackageCard";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="flex-grow flex flex-col items-center py-16 px-4 md:py-24 relative">
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="fixed top-0 left-0 w-screen h-screen object-cover -z-10"
      >
        <source src="/media/wedding-bg.mp4" type="video/mp4" />
      </video>
      <div className="container mx-auto w-full max-w-6xl z-10">
        
        <div className="text-center mb-16 bg-black/40 backdrop-blur-md p-6 md:p-8 rounded-xl border border-white/10">
          <h1 className="text-4xl md:text-5xl lg:text-7xl text-white font-rouge mb-6 drop-shadow-lg">
            Service Packages & Offerings
          </h1>
          <div className="w-24 h-1 bg-neon-green mx-auto rounded"></div>
          <p className="text-white/90 mt-6 max-w-3xl mx-auto text-lg mb-8 font-playfair drop-shadow-md">
            Our all-inclusive bundles are designed to provide a seamless entertainment experience for your most important events. Every package includes a custom-tailored playlist geared toward your specific needs.
          </p>
          <Link 
            href="/booking" 
            className="inline-block px-10 py-4 bg-siren-red text-white text-lg font-playfair font-bold tracking-wide rounded-sm shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:bg-neon-green hover:text-deep-ocean hover:shadow-[0_0_20px_rgba(57,255,20,0.6)] transition-all duration-300 hover:scale-105"
          >
            Book Your Wedding
          </Link>
        </div>
        
        {/* Main Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <PackageCard 
            title="The &quot;Anchor&quot; Full-Service Wedding Package"
            description="A comprehensive experience including professional DJing for the ceremony and reception, a hosted Karaoke cocktail hour, live vocal performances for the first dance, and full-day photography coverage with a high-resolution digital gallery. Includes a personalized &quot;Smooth Sailing&quot; family-friendly playlist."
            features={[
              "DJing for ceremony and reception",
              "Hosted Karaoke cocktail hour",
              "Live vocal performance for first dance",
              "Full-day photography with digital gallery",
              "Personalized 'Smooth Sailing' playlist"
            ]}
          />
          <PackageCard 
            title="The &quot;Tropical Bash&quot; Themed Party Bundle"
            description="Perfect for birthdays or corporate events. Features a themed DJ set (e.g., 80s Beach Party or Luau), 3 hours of Karaoke with a wide song library, roving event photography, and a custom themed vocal set. Features an &quot;Island Vibes&quot; tailored playlist."
            features={[
              "Themed DJ set",
              "3 hours of Karaoke",
              "Roving event photography",
              "Custom themed vocal set",
              "'Island Vibes' tailored playlist"
            ]}
          />
          <PackageCard 
            title="The &quot;First Mate&quot; Vocal & DJ Combo"
            description="Ideal for intimate special events. Professional DJ services paired with live vocal sets during dinner or cocktail hour. Includes a custom-tailored playlist specifically curated for your guest demographic."
            features={[
              "Professional DJ services",
              "Live vocal sets during dinner/cocktail hour",
              "Custom-tailored curated playlist"
            ]}
          />
          <PackageCard 
            title="The &quot;Voyager&quot; Photography & Music Duo"
            description="High-quality event photography combined with professional DJ and Karaoke services. Focuses on capturing the energy of the dance floor and the fun of the Karaoke stage. Includes a family-friendly &quot;Safe Harbor&quot; playlist option."
            features={[
              "High-quality event photography",
              "Professional DJ services",
              "Karaoke services",
              "Family-friendly 'Safe Harbor' playlist"
            ]}
          />
        </div>

        {/* Add-Ons */}
        <div className="mb-20">
          <h2 className="text-4xl font-rouge text-white mb-8 border-b border-white/20 pb-4 drop-shadow-lg text-center md:text-left">Featured Add-Ons</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PackageCard 
              title="Signature Karaoke Spotlight"
              description="Can be added to any music package. Includes a dedicated KJ (Karaoke Jockey), lyrics monitor, and professional microphones to turn any event into a star-studded performance."
              features={[
                "Dedicated KJ (Karaoke Jockey)",
                "Lyrics monitor display",
                "Professional microphones"
              ]}
              isAddOn={true}
            />
            <PackageCard 
              title="The &quot;Digital Horizon&quot; Live-Stream Service"
              description="Ensure that no one misses the celebration, no matter the distance. The &quot;Digital Horizon&quot; add-on provides high-quality live streaming for your most important moments, allowing remote family, friends, or colleagues to join the festivities in real-time."
              features={[
                "High-quality real-time broadcasting",
                "Remote access for family and friends",
                "Perfect for ceremonies, keynotes, or peak bash moments"
              ]}
              isAddOn={true}
            />
          </div>
        </div>

        {/* Individual Services */}
        <div className="mb-20">
          <h2 className="text-4xl font-rouge text-white mb-8 border-b border-white/20 pb-4 drop-shadow-lg text-center md:text-left">Individual Service Offerings</h2>
          <div className="bg-black/40 backdrop-blur-md p-6 md:p-8 rounded-xl border border-white/10 mb-8">
            <p className="text-white/90 leading-relaxed font-playfair drop-shadow-md">
              Uncharted Seas Entertainment also offers each of our professional services individually. Please note that all services are charged at a rate to be decided once a contract is negotiated, apart from Vocal Performances, which may be charged hourly or per song.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-black/60 backdrop-blur-md p-6 md:p-8 rounded-lg border border-white/10 hover:border-neon-green/50 transition-colors shadow-xl">
              <h3 className="text-3xl font-rouge text-white mb-4 drop-shadow-md">DJ Services</h3>
              <p className="text-white/90 mb-6 leading-relaxed font-playfair drop-shadow-sm">High-energy, professional mixing for any occasion. We specialize in curating tailored playlists for family-friendly gatherings or specific themed parties (80s, Tropical, etc.).</p>
              <div className="p-3 bg-black/40 rounded border-l-2 border-siren-red">
                <p className="text-sm text-white italic font-medium font-playfair">Pricing: Determined hourly upon contract negotiation.</p>
              </div>
            </div>
            
            <div className="bg-black/60 backdrop-blur-md p-6 md:p-8 rounded-lg border border-white/10 hover:border-neon-green/50 transition-colors shadow-xl">
              <h3 className="text-3xl font-rouge text-white mb-4 drop-shadow-md">Karaoke Services</h3>
              <p className="text-white/90 mb-6 leading-relaxed font-playfair drop-shadow-sm">Bring the spotlight to your guests with a massive song library and professional-grade audio equipment. Whether it's a small party or a large event, our KJ handles everything.</p>
              <div className="p-3 bg-black/40 rounded border-l-2 border-siren-red">
                <p className="text-sm text-white italic font-medium font-playfair">Pricing: Determined hourly upon contract negotiation.</p>
              </div>
            </div>
            
            <div className="bg-black/60 backdrop-blur-md p-6 md:p-8 rounded-lg border border-white/10 hover:border-neon-green/50 transition-colors shadow-xl">
              <h3 className="text-3xl font-rouge text-white mb-4 drop-shadow-md">Vocal Performances</h3>
              <p className="text-white/90 mb-6 leading-relaxed font-playfair drop-shadow-sm">Live professional singing to elevate your event's atmosphere. This service is uniquely flexible to fit your event's needs.</p>
              <div className="p-3 bg-black/40 rounded border-l-2 border-siren-red">
                <p className="text-sm text-white italic font-medium font-playfair">Pricing: Charged either at an hourly rate or on a per-song basis depending on the situation.</p>
              </div>
            </div>
            
            <div className="bg-black/60 backdrop-blur-md p-6 md:p-8 rounded-lg border border-white/10 hover:border-neon-green/50 transition-colors shadow-xl">
              <h3 className="text-3xl font-rouge text-white mb-4 drop-shadow-md">Photography Services</h3>
              <p className="text-white/90 mb-6 leading-relaxed font-playfair drop-shadow-sm">Capturing every moment from the dance floor to the karaoke stage. High-resolution digital delivery for weddings and special events. Video/streaming available upon request.</p>
              <div className="p-3 bg-black/40 rounded border-l-2 border-siren-red">
                <p className="text-sm text-white italic font-medium font-playfair">Pricing: Determined hourly upon contract negotiation.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA and Disclaimer */}
        <div className="bg-black/60 backdrop-blur-lg border border-nautical-blue/50 rounded-xl p-6 md:p-12 text-center shadow-[0_0_40px_rgba(30,58,138,0.4)] relative z-10">
          <h2 className="text-5xl md:text-7xl font-rouge text-white mb-6 drop-shadow-lg">Ready to set sail?</h2>
          <p className="text-white/90 mb-10 max-w-2xl mx-auto text-lg font-playfair drop-shadow-md">
            Contact Uncharted Seas Entertainment, LLC today to begin negotiating your custom contract and secure your date.
          </p>
          <Link 
            href="/booking" 
            className="inline-block px-12 py-5 bg-siren-red text-white text-xl font-playfair font-bold tracking-wide rounded-sm shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:bg-neon-green hover:text-deep-ocean hover:shadow-[0_0_25px_rgba(57,255,20,0.6)] transition-all duration-300 hover:scale-105 mb-12"
          >
            Start Your Journey
          </Link>
          
          <div className="text-left text-xs md:text-sm text-white/70 italic border-t border-white/20 pt-8 leading-relaxed font-playfair drop-shadow-sm">
            <p>*: Please Note: Live-streaming service is strictly limited by the Wi-Fi capabilities and bandwidth availability at the event venue. It is a requirement that the venue possesses the necessary upload speeds for a stable broadcast. The client booking the event is solely responsible for verifying Wi-Fi capability and availability with the venue prior to the event. If the live-stream cannot be performed on the day of the event due to insufficient bandwidth or a failure to verify connectivity, the deposit for this service will not be refunded.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
