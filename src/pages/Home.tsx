import { Calendar, Mic, Music, Play, Star, Trophy, Users, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// Utility for countdown timer
const targetDate = new Date('2026-06-11T21:00:00').getTime();

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col w-full">
      
      {/* Hero Section */}
      <section className="relative w-full min-h-[600px] lg:min-h-[85vh] flex items-center bg-black overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/6/62/Luciano_Ligabue%2C_portrait%2C_october_2012.jpg")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-liga-dark via-liga-dark/60 to-transparent lg:bg-gradient-to-r lg:from-liga-dark lg:via-liga-dark/80 lg:to-transparent"></div>
        
        <div className="relative w-full max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
          
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            <h1 className="flex flex-col items-center lg:items-start mb-6">
              <span className="font-heading text-6xl md:text-8xl lg:text-9xl text-white tracking-widest leading-none">
                LUCIANO
              </span>
              <span className="font-heading text-7xl md:text-9xl lg:text-[10rem] text-white tracking-widest leading-none -mt-2 md:-mt-6">
                LIGABUE
              </span>
              <span className="font-script text-liga-red text-4xl md:text-5xl lg:text-6xl -mt-4 md:-mt-8 ml-0 lg:ml-4 rotate-[-2deg]">
                Una vita da raccontare attraverso la musica
              </span>
            </h1>
            
            <p className="text-gray-300 text-sm md:text-base max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Dal 1989 racconta storie, emozioni e verità.
              Ligabue è la voce di intere generazioni. 
              Scopri la sua storia, la sua musica, i suoi concerti 
              e tutto il mondo che lo circonda.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Link to="/biografia" className="w-full sm:w-auto bg-liga-red hover:bg-liga-red-dark text-white text-xs font-bold uppercase tracking-wider py-4 px-8 transition-colors flex items-center justify-center gap-2">
                <Star size={16} />
                Scopri la sua storia
              </Link>
              <Link to="/canzoni" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white text-xs font-bold uppercase tracking-wider py-4 px-8 transition-colors flex items-center justify-center gap-2">
                <Play size={16} fill="currentColor" />
                Ascolta le canzoni
              </Link>
              <Link to="/tour" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white text-xs font-bold uppercase tracking-wider py-4 px-8 transition-colors flex items-center justify-center gap-2">
                <Calendar size={16} />
                Prossimi concerti
              </Link>
            </div>
          </div>
          
          {/* Right: Countdown Box */}
          <div className="w-full max-w-md bg-black/40 backdrop-blur-md border border-white/10 p-8 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-liga-red"></div>
            
            <h3 className="text-liga-red font-heading text-3xl tracking-widest mb-2">PROSSIMO CONCERTO</h3>
            <h2 className="text-white font-heading text-4xl tracking-wider mb-2">LIGABUE INDOOR</h2>
            <p className="text-gray-300 text-sm tracking-widest uppercase mb-8">11 Giugno • Unipol Arena - Bologna</p>
            
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="flex flex-col items-center">
                <span className="text-4xl lg:text-5xl font-heading text-liga-red">{timeLeft.days}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 mt-1">Giorni</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl lg:text-5xl font-heading text-liga-red">{timeLeft.hours}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 mt-1">Ore</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl lg:text-5xl font-heading text-liga-red">{timeLeft.minutes}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 mt-1">Minuti</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl lg:text-5xl font-heading text-liga-red">{timeLeft.seconds}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 mt-1">Secondi</span>
              </div>
            </div>
            
            <a href="#" className="inline-block w-full bg-liga-red hover:bg-liga-red-dark text-white text-sm font-bold uppercase tracking-wider py-4 transition-colors">
              Acquista Biglietti
            </a>
          </div>
        </div>
      </section>

      {/* Highlights Grid (Horizontal Scroll on mobile/tablet, Grid on wide screens) */}
      <section className="bg-black border-y border-white/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex overflow-x-auto scrollbar-hide snap-x lg:grid lg:grid-cols-7 divide-x divide-white/10">
            {gridItems.map((item, i) => (
              <div key={i} className="min-w-[280px] lg:min-w-0 flex flex-col p-6 snap-start group cursor-pointer hover:bg-white/5 transition-colors">
                <h4 className="font-heading text-xl tracking-wider text-center mb-4 uppercase">{item.title}</h4>
                <div className="relative aspect-video mb-4 overflow-hidden bg-gray-900">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  {item.hasPlay && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-black/30 backdrop-blur-sm group-hover:bg-liga-red group-hover:border-liga-red transition-all">
                        <Play size={20} fill="white" className="ml-1" />
                      </div>
                    </div>
                  )}
                </div>
                <p className="text-sm text-center text-gray-300 mb-4 px-2 min-h-[40px] flex items-center justify-center">
                  {item.desc}
                </p>
                <Link to={item.link} className="mt-auto text-liga-red text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1 group-hover:text-white transition-colors">
                  Scopri di più <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-liga-dark py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 divide-x-0 lg:divide-x divide-white/10">
          <div className="flex items-center justify-center gap-4 px-4">
            <Star size={36} className="text-white/40" />
            <div className="flex flex-col">
              <span className="font-heading text-4xl text-liga-red leading-none">35+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mt-1">Anni di carriera</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <Music size={36} className="text-white/40" />
            <div className="flex flex-col">
              <span className="font-heading text-4xl text-liga-red leading-none">14</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mt-1">Album pubblicati</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <Mic size={36} className="text-white/40" />
            <div className="flex flex-col">
              <span className="font-heading text-4xl text-liga-red leading-none">1200+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mt-1">Concerti realizzati</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <Trophy size={36} className="text-white/40" />
            <div className="flex flex-col">
              <span className="font-heading text-4xl text-liga-red leading-none">20+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mt-1">Premi ricevuti</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4 col-span-2 md:col-span-1">
            <Users size={36} className="text-white/40" />
            <div className="flex flex-col">
              <span className="font-heading text-4xl text-liga-red leading-none">5 Milioni+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mt-1">Fan in tutto il mondo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative py-24 md:py-32 bg-black overflow-hidden flex items-center border-t border-white/5">
        <div 
          className="absolute right-0 top-0 bottom-0 w-full lg:w-2/3 bg-cover bg-left opacity-30 lg:opacity-50 mask-image-gradient"
          style={{ 
            backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/6/6d/Ligabue_2010-09-18_Torino_1.jpg")',
            maskImage: 'linear-gradient(to right, transparent, black)' 
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 w-full flex flex-col md:flex-row items-center justify-between z-10">
          <div className="md:w-1/3 mb-8 md:mb-0">
             {/* Profile silhouette placeholder if needed, or left empty relying on bg */}
          </div>
          <div className="md:w-2/3 text-center md:text-left">
            <div className="relative inline-block">
              <span className="absolute -top-12 -left-8 text-8xl text-white/10 font-serif font-black">"</span>
              <h2 className="font-script text-4xl md:text-5xl lg:text-6xl text-white leading-tight lg:leading-snug mb-8 max-w-2xl">
                La musica non è qualcosa da spiegare, è qualcosa da vivere.
              </h2>
            </div>
            <div className="flex justify-center md:justify-end pr-0 md:pr-12">
               <span className="font-script text-4xl text-white/50">Ligabue</span>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}

const gridItems = [
  {
    title: 'Ultime News',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Liga_in_ascolto.jpg',
    desc: 'Nuovo singolo in arrivo a maggio',
    link: '/news',
    hasPlay: false
  },
  {
    title: 'Prossimi Concerti',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/LigabueL72012Pugno.jpg',
    desc: 'Tutte le date del tour nei palazzetti',
    link: '/tour',
    hasPlay: false
  },
  {
    title: 'Album in evidenza',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Jury_du_66%C3%A8me_Festival_du_Cin%C3%A9ma_de_Venise_%28Mostra%29.jpg',
    desc: '"Dedicato a noi" - Il nuovo album',
    link: '/discografia',
    hasPlay: false
  },
  {
    title: 'Canzone della settimana',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Ligabue_2010-09-18_Torino_1.jpg',
    desc: 'Questa è la mia vita - Riascoltala ora',
    link: '/canzoni',
    hasPlay: true
  },
  {
    title: 'Foto recenti',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Luciano_Ligabue%2C_portrait%2C_october_2012.jpg',
    desc: 'Le immagini più belle dei concerti',
    link: '/foto',
    hasPlay: false
  },
  {
    title: 'Video selezionati',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Liga_in_ascolto.jpg',
    desc: 'Live, backstage e molto altro',
    link: '/video',
    hasPlay: true
  },
  {
    title: 'Entra nella community',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/LigabueL72012Pugno.jpg',
    desc: 'Iscriviti al Fan Club e resta aggiornato',
    link: '/fanclub',
    hasPlay: false
  }
];
