import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-deep-ocean/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-4xl font-lavishly text-white hover:text-neon-green transition-colors">
          Uncharted Seas
        </Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Home</Link>
          <Link href="/live-events" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Live Events</Link>
          <Link href="/photography" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Photography</Link>
          <Link href="/weddings" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Weddings</Link>
          <Link href="/videos" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Videos</Link>
          <Link href="/booking" className="text-3xl font-lavishly text-white hover:text-siren-red transition-colors font-medium">Book Us</Link>
        </nav>
      </div>
    </header>
  );
}
