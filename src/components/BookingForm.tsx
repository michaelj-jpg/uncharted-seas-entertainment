"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { submitBooking } from "../actions/submitBooking";

function BookingFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    if (serviceParam) {
      setSelectedService(serviceParam);
    }
  }, [serviceParam]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setIsSuccess(false);
    setErrorMessage("");

    const formData = new FormData(form);
    const result = await submitBooking(formData);

    setIsSubmitting(false);
    
    if (result.success) {
      setIsSuccess(true);
      form.reset();
    } else {
      setErrorMessage(result.error || "An unexpected error occurred.");
    }
  }

  if (isSuccess) {
    return (
      <div className="bg-black/60 backdrop-blur-md border border-neon-green text-white p-10 rounded-xl text-center shadow-[0_0_25px_rgba(57,255,20,0.2)] max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-green/20 text-neon-green mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-serif text-neon-green mb-4">Submission Successful!</h3>
        <p className="text-lg text-white/80 mb-8 leading-relaxed">
          Thank you for reaching out to Uncharted Seas Entertainment. We will be in touch soon.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="px-8 py-3 bg-transparent border border-neon-green hover:bg-neon-green hover:text-nautical-blue text-white font-serif font-medium rounded transition-all duration-300 hover:scale-105"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <>
      {errorMessage && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500 text-red-500 rounded-md text-center w-full max-w-2xl mx-auto">
          {errorMessage}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-2xl mx-auto bg-black/60 backdrop-blur-md p-6 md:p-10 border border-white/10 rounded-xl shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className="text-white/80 font-medium">Full Name</label>
          <input 
            type="text" 
            id="fullName" 
            name="full_name" 
            required
            pattern="[A-Za-z ]+"
            title="Name can only contain letters and spaces"
            className="bg-transparent border border-nautical-blue rounded px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all"
            placeholder="Jane Doe"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-white/80 font-medium">Email Address</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required
            className="bg-transparent border border-nautical-blue rounded px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all"
            placeholder="jane@example.com"
          />
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="phone" className="text-white/80 font-medium">Phone Number</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            required
            pattern="\(\d{3}\) - \d{3} - \d{4}"
            title="Please use the format: (###) - ### - ####"
            className="bg-transparent border border-nautical-blue rounded px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all"
            placeholder="(123) - 456 - 7890"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="eventDate" className="text-white/80 font-medium">Event Date</label>
          <input 
            type="date" 
            id="eventDate" 
            name="eventDate" 
            required
            className="bg-transparent border border-nautical-blue rounded px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="eventVenue" className="text-white/80 font-medium">Event Venue/Location</label>
          <input 
            type="text" 
            id="eventVenue" 
            name="eventVenue" 
            required
            className="bg-transparent border border-nautical-blue rounded px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all"
            placeholder="e.g. Jekyll Island Club"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="serviceNeeded" className="text-white/80 font-medium">Service Needed</label>
        <select 
          id="serviceNeeded" 
          name="serviceNeeded" 
          required
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="bg-black/80 backdrop-blur-md border border-nautical-blue rounded px-4 py-3 text-white focus:outline-none focus:border-neon-green focus:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all"
        >
          <option value="">Select a package...</option>
          <option value="The Anchor">The Anchor (Full-Service Wedding)</option>
          <option value="The Tropical Bash">The Tropical Bash (Themed Party)</option>
          <option value="The First Mate">The First Mate (Vocal & DJ Combo)</option>
          <option value="The Voyager">The Voyager (Photography & Music Duo)</option>
          <option value="Photography Session">Photography Session</option>
          <option value="Custom/Individual Services">Custom / Individual Services</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="eventDetails" className="text-white/80 font-medium">Event Details</label>
        <textarea 
          id="eventDetails" 
          name="eventDetails" 
          required
          rows={5}
          className="bg-transparent border border-nautical-blue rounded px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all resize-y"
          placeholder="Tell us a little bit about your event..."
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className={`mt-4 px-8 py-5 bg-siren-red text-white text-xl font-serif font-bold tracking-wider rounded-sm shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all duration-300 ${isSubmitting ? 'opacity-70 cursor-wait' : 'hover:bg-neon-green hover:text-deep-ocean hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] hover:scale-105'}`}
      >
        {isSubmitting ? 'Sending...' : 'Submit Booking Request'}
      </button>
    </form>
    </>
  );
}

export default function BookingForm() {
  return (
    <Suspense fallback={<div className="text-center text-white p-10">Loading form...</div>}>
      <BookingFormInner />
    </Suspense>
  );
}
