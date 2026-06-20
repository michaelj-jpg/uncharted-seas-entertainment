export interface ShowCardProps {
  date: string;
  venue: string;
  location: string;
  time: string;
}

export default function ShowCard({ date, venue, location, time }: ShowCardProps) {
  return (
    <div className="bg-deep-ocean border border-nautical-blue/40 hover:border-nautical-blue hover:shadow-[0_0_20px_rgba(30,58,138,0.4)] transition-all duration-300 rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div className="flex flex-col min-w-[120px]">
        <span className="text-neon-green font-bold text-xl tracking-wider">{date}</span>
        <span className="text-white/70 text-sm mt-1">{time}</span>
      </div>
      
      <div className="flex flex-col flex-grow">
        <h3 className="text-2xl font-serif text-white mb-1">{venue}</h3>
        <span className="text-white/60 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {location}
        </span>
      </div>
      
      <div className="mt-4 md:mt-0">
        <button className="px-6 py-2 bg-transparent text-white border border-nautical-blue rounded hover:bg-nautical-blue hover:text-white transition-all duration-300 hover:scale-105 whitespace-nowrap font-serif font-medium">
          View Details
        </button>
      </div>
    </div>
  );
}
