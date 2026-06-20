interface VideoEmbedProps {
  youtubeId?: string;
  videoUrl?: string;
  title?: string;
}

export default function VideoEmbed({ youtubeId, videoUrl, title = "YouTube video player" }: VideoEmbedProps) {
  const src = youtubeId 
    ? `https://www.youtube.com/embed/${youtubeId}` 
    : videoUrl;

  if (!src) return null;

  return (
    <div className="w-full aspect-video rounded-xl overflow-hidden border-2 border-nautical-blue/30 shadow-[0_0_15px_rgba(30,58,138,0.3)] hover:border-nautical-blue/80 hover:shadow-[0_0_20px_rgba(30,58,138,0.6)] transition-all duration-300 relative group bg-black">
      <iframe 
        className="absolute top-0 left-0 w-full h-full"
        src={src} 
        title={title} 
        frameBorder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerPolicy="strict-origin-when-cross-origin" 
        allowFullScreen
      ></iframe>
    </div>
  );
}
