import BookingForm from "../../components/BookingForm";
import Image from "next/image";

export default function BookingPage() {
  return (
    <div className="flex-grow flex flex-col items-center py-16 px-4 md:py-24 relative">
      <Image alt="Booking Background" className="object-cover fixed -z-10" fill priority src="/media/Desk.JPG"/>
      <div className="container mx-auto w-full max-w-4xl z-10">
        <div className="text-center mb-12 md:mb-16 bg-black/60 backdrop-blur-md p-6 md:p-8 rounded-xl border border-white/10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-serif mb-6 drop-shadow-lg">
            Book Your Voyage
          </h1>
          <div className="w-24 h-1 bg-neon-green mx-auto rounded"></div>
          <p className="text-white/90 mt-6 max-w-2xl mx-auto text-lg leading-relaxed drop-shadow-md">
            Ready to secure unforgettable entertainment for your next event? Fill out the form below to begin the contract process. Dates book up fast, so we encourage clients to secure their dates early!
          </p>
        </div>
        
        <BookingForm />
      </div>
    </div>
  );
}
