import { Facebook, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex flex-col leading-none mb-6">
            <span className="font-heading text-3xl tracking-wider text-white">LIGABUE</span>
            <span className="font-heading text-liga-red text-xs tracking-[0.2em] -mt-1">FAN EXPERIENCE</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Il primo portale dedicato a Luciano Ligabue. Notizie, musica, concerti, immagini e molto altro. 
            Un punto di riferimento per tutti i fan.
          </p>
        </div>

        {/* Esplora */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-6">Esplora</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/biografia" className="hover:text-white transition-colors">Biografia</Link></li>
            <li><Link to="/discografia" className="hover:text-white transition-colors">Discografia</Link></li>
            <li><Link to="/canzoni" className="hover:text-white transition-colors">Canzoni</Link></li>
            <li><Link to="/tour" className="hover:text-white transition-colors">Tour e concerti</Link></li>
          </ul>
        </div>

        {/* Risorse & Info */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-6">Risorse</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/foto" className="hover:text-white transition-colors">Foto</Link></li>
              <li><Link to="/video" className="hover:text-white transition-colors">Video</Link></li>
              <li><Link to="/news" className="hover:text-white transition-colors">News</Link></li>
              <li><Link to="/fanclub" className="hover:text-white transition-colors">Fan Club</Link></li>
              <li><Link to="/contatti" className="hover:text-white transition-colors">Contatti</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-6">Info Legali</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termini e Condizioni</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Note legali</a></li>
            </ul>
          </div>
        </div>

        {/* Seguici & Newsletter */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-6">Seguici</h4>
          <div className="flex items-center space-x-4 mb-8">
            <a href="#" className="hover:text-liga-red transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-liga-red transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-liga-red transition-colors"><Youtube size={24} /></a>
            {/* Spotify SVG */}
            <a href="#" className="hover:text-liga-red transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.24 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15.001 10.62 18.721 12.9c.36.181.54.781.24 1.14zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.239.54-.959.72-1.559.3z" />
              </svg>
            </a>
          </div>
          
          <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Iscriviti alla Newsletter</h4>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="La tua email" 
              className="bg-white/5 border border-white/10 text-white px-4 py-2 w-full text-sm focus:outline-none focus:border-liga-red transition-colors"
            />
            <button className="bg-liga-red hover:bg-liga-red-dark text-white px-4 py-2 text-sm font-bold uppercase transition-colors">
              Iscriviti
            </button>
          </form>
        </div>
      </div>

      {/* Copyright Note */}
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Ligabue Fan Experience - Fan site non ufficiale. Questo sito non è gestito da Luciano Ligabue, dal suo management o da Warner Music Italy.</p>
      </div>
    </footer>
  );
}
