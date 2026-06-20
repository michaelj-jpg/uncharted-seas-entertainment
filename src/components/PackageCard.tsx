import Link from 'next/link';

export interface PackageCardProps {
  title: string;
  description: string;
  features: string[];
  priceNote?: string;
  isAddOn?: boolean;
}

export default function PackageCard({ title, description, features, priceNote, isAddOn }: PackageCardProps) {
  let serviceParam = "Custom/Individual Services";
  if (title.includes("Anchor")) serviceParam = "The Anchor";
  else if (title.includes("Tropical Bash")) serviceParam = "The Tropical Bash";
  else if (title.includes("First Mate")) serviceParam = "The First Mate";
  else if (title.includes("Voyager")) serviceParam = "The Voyager";
  else if (title.includes("Photography") || title.includes("Digital Horizon") || title.includes("Spotlight")) serviceParam = "Photography Session";
  
  if (isAddOn) {
    serviceParam = "Custom/Individual Services"; // Default for add-ons unless specified otherwise
  }

  return (
    <div className={`bg-black/60 backdrop-blur-md border ${isAddOn ? 'border-neon-green/50' : 'border-white/20'} rounded-lg p-6 md:p-8 flex flex-col h-full shadow-xl transition-transform hover:-translate-y-1`}>
      <h3 className={`text-4xl font-rouge drop-shadow-md mb-4 leading-tight ${isAddOn ? 'text-neon-green' : 'text-white'}`}>{title}</h3>
      <p className="text-white/90 mb-6 flex-grow font-playfair drop-shadow-sm">{description}</p>
      
      {features.length > 0 && (
        <ul className="mb-8 space-y-3 font-playfair">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start text-white/80 drop-shadow-sm">
              <svg className="w-5 h-5 text-neon-green mr-3 mt-0.5 flex-shrink-0 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      
      {priceNote && (
        <div className="mb-6 p-4 bg-black/40 rounded border-l-4 border-nautical-blue">
          <p className="text-sm text-white/80 italic font-playfair">{priceNote}</p>
        </div>
      )}
      
      <div className="mt-auto pt-4 border-t border-white/20">
        <Link 
          href={`/booking?service=${encodeURIComponent(serviceParam)}`}
          className="inline-block w-full text-center px-6 py-3 bg-siren-red text-white font-playfair font-bold tracking-wider rounded-sm hover:bg-neon-green hover:text-deep-ocean hover:shadow-[0_0_15px_rgba(57,255,20,0.6)] transition-all duration-300 hover:scale-105"
        >
          Book {isAddOn ? 'Add-On' : 'Package'}
        </Link>
      </div>
    </div>
  );
}
