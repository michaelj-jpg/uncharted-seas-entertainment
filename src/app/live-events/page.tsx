import Link from 'next/link';

export default function LiveEventsPage() {
  const events = [
    {
      date: 'July 18, 2026',
      venue: 'The Local',
      location: '13299 Cleveland Street W., Nahunta, GA'
    },
    {
      date: 'August 8, 2026',
      venue: 'The Local',
      location: '13299 Cleveland Street W., Nahunta, GA'
    }
  ];

  return (
    <main className="relative w-full min-h-[100dvh] overflow-hidden text-crisp flex flex-col items-center py-16 px-4 md:py-24">
      <video
        src="/media/live-event-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      <div className="relative z-10 w-full max-w-5xl mx-auto bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-8 md:p-12 shadow-2xl">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-pacifico mb-6 text-white">
            Live Events
          </h1>
          <div className="w-24 h-1 bg-neon-green mx-auto rounded"></div>
          <p className="text-white/80 mt-6 max-w-2xl mx-auto text-lg font-lato">
            Experience the energy of our live performances. Check out our upcoming shows and past highlights.
          </p>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {events.map((event, index) => (
            <div key={index} className="bg-deep-ocean/60 backdrop-blur-sm border border-white/10 hover:border-neon-green/50 hover:shadow-[0_0_20px_rgba(57,255,20,0.2)] transition-all duration-300 rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex flex-col min-w-[160px]">
                <span className="font-pacifico text-neon-green text-2xl tracking-wider">{event.date}</span>
              </div>
              
              <div className="flex flex-col flex-grow">
                <h3 className="text-3xl font-pacifico text-white mb-2">{event.venue}</h3>
                <span className="text-white/80 flex items-center gap-2 font-lato">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  {event.location}
                </span>
              </div>
              
              <div className="mt-4 md:mt-0">
                <button className="px-6 py-2 bg-transparent text-white border border-nautical-blue rounded hover:bg-nautical-blue hover:text-white transition-all duration-300 hover:scale-105 whitespace-nowrap font-serif font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link 
            href="/booking" 
            className="inline-block px-8 py-4 bg-navy text-crisp font-serif font-bold text-lg rounded-md hover:bg-sky transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Book Us For Your Next Event
          </Link>
        </div>
      </div>
    </main>
  );
}
