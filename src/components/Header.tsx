import { Facebook, Instagram, Menu, Youtube, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Biografia', path: '/biografia' },
  { name: 'Discografia', path: '/discografia' },
  { name: 'Canzoni', path: '/canzoni' },
  { name: 'Tour e Concerti', path: '/tour' },
  { name: 'Foto', path: '/foto' },
  { name: 'Video', path: '/video' },
  { name: 'News', path: '/news' },
  { name: 'Fan Club', path: '/fanclub' },
  { name: 'Contatti', path: '/contatti' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col justify-center leading-none">
          <span className="font-heading text-4xl tracking-wider text-white">LIGABUE</span>
          <span className="font-heading text-liga-red text-sm tracking-[0.2em] -mt-1">FAN EXPERIENCE</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[11px] font-bold uppercase tracking-wider transition-colors relative group ${
                location.pathname === link.path ? 'text-liga-red' : 'text-white hover:text-gray-300'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-0 h-0.5 bg-liga-red transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          ))}
        </nav>

        {/* Socials & CTA (Desktop) */}
        <div className="hidden lg:flex items-center space-x-6">
          <div className="flex items-center space-x-4 text-white">
            <a href="#" className="hover:text-liga-red transition-colors"><Facebook size={18} /></a>
            <a href="#" className="hover:text-liga-red transition-colors"><Instagram size={18} /></a>
            <a href="#" className="hover:text-liga-red transition-colors"><Youtube size={20} /></a>
            {/* Spotify SVG since Lucide doesn't have it built-in */}
            <a href="#" className="hover:text-liga-red transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.24 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15.001 10.62 18.721 12.9c.36.181.54.781.24 1.14zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.239.54-.959.72-1.559.3z" />
              </svg>
            </a>
          </div>
          <button className="bg-liga-red hover:bg-liga-red-dark text-white text-xs font-bold uppercase tracking-wider py-3 px-6 transition-colors">
            Iscriviti alla Newsletter
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="xl:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-black border-t border-white/10 absolute w-full h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="flex flex-col p-6 space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-lg font-bold uppercase tracking-wider text-white hover:text-liga-red"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6 border-t border-white/10">
              <button className="w-full bg-liga-red text-white font-bold uppercase py-4">
                Iscriviti alla Newsletter
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
