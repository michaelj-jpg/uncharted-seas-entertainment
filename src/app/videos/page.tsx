import VideoEmbed from "../../components/VideoEmbed";

export default function VideosPage() {
  return (
    <div className="flex-grow bg-deep-ocean flex flex-col py-16 px-4 md:py-24">
      <div className="container mx-auto w-full max-w-6xl">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-serif mb-6">
            Live Performances
          </h1>
          <div className="w-24 h-1 bg-neon-green mx-auto rounded"></div>
          <p className="text-white/70 mt-6 max-w-2xl mx-auto text-lg">
            Experience the energy and passion of our live shows. Watch our past performances and see what we can bring to your next event.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full">
          {/* Main video from embed code */}
          <VideoEmbed 
            videoUrl="https://www.youtube.com/embed/JkuywY7EnEQ?si=gDJ8gUA_o9W6Dguc" 
            title="Uncharted Seas Live Performance" 
          />
          
          {/* Placeholder for a second video */}
          <VideoEmbed 
            youtubeId="JkuywY7EnEQ" 
            title="Uncharted Seas Live Performance 2" 
          />
        </div>
      </div>
    </div>
  );
}
