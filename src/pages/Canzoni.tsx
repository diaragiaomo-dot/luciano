import { Play, Pause, Heart, Share2, Music } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const songs = [
  { id: 1, title: 'Certe notti', album: 'Buon compleanno Elvis', year: '1995', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/14/24/6f/14246f00-8ed5-4642-d4f5-c82619753ebf/mzaf_8790682161018782898.plus.aac.p.m4a' },
  { id: 2, title: 'Urlando contro il cielo', album: 'Lambrusco coltelli rose & pop corn', year: '1991', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/3b/3f/46/3b3f46e6-af20-db34-cd61-42bf254c0296/mzaf_10393722851976505662.plus.aac.p.m4a' },
  { id: 3, title: 'Piccola stella senza cielo', album: 'Ligabue', year: '1990', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c0/9a/ab/c09aab88-9d15-537d-7650-e465bf87ecb2/mzaf_16326805594373836685.plus.aac.p.m4a' },
  { id: 4, title: 'Ho messo via', album: 'Sopravvissuti e sopravviventi', year: '1993', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/6f/74/57/6f7457bd-55a3-87c2-d56e-a67888f1791a/mzaf_6032615867662178402.plus.aac.p.m4a' },
  { id: 5, title: 'Una vita da mediano', album: 'Miss Mondo', year: '1999', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/95/cb/f8/95cbf851-da5b-f22c-faf0-4c58bd727fd1/mzaf_13640323929921939253.plus.aac.p.m4a' },
  { id: 6, title: 'Questa è la mia vita', album: 'Fuori come va?', year: '2002', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/db/62/a3/db62a386-87ba-75c6-f474-459f80ab4128/mzaf_4176900549237822441.plus.aac.p.m4a' },
  { id: 7, title: 'Tra palco e realtà', album: 'Su e giù da un palco', year: '1997', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/ea/1c/5d/ea1c5d8b-39fc-af27-4e0a-9535b22e897d/mzaf_1601991160834105768.plus.aac.p.m4a' },
  { id: 8, title: 'Il giorno di dolore che uno ha', album: 'Su e giù da un palco', year: '1997', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/15/99/87/15998786-1d81-712f-bea2-42649cdcfe0b/mzaf_16561004943941286010.plus.aac.p.m4a' },
  { id: 9, title: 'Balliamo sul mondo', album: 'Ligabue', year: '1990', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/2d/0c/b8/2d0cb81c-fc20-311e-8735-e849bb2c0bc5/mzaf_14906621056152657625.plus.aac.p.m4a' },
  { id: 10, title: 'Non è tempo per noi', album: 'Ligabue', year: '1990', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/6a/76/e6/6a76e657-5baa-04c2-d8b7-91d5dffdf284/mzaf_5538385837786290666.plus.aac.p.m4a' },
  { id: 11, title: 'Leggero', album: 'Buon compleanno Elvis', year: '1995', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/06/61/e6/0661e616-6de4-0e63-a4ad-ff1e6e8c4881/mzaf_4005214240646337600.plus.aac.p.m4a' },
  { id: 12, title: 'L\'odore del sesso', album: 'Miss Mondo', year: '1999', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/96/f4/74/96f47435-c879-ef24-d6c8-0379f22a99b1/mzaf_4800728567995249823.plus.aac.p.m4a' },
  { id: 13, title: 'Gli ostacoli del cuore', album: 'Giro del mondo', year: '2015', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e8/e0/c8/e8e0c85a-107a-7369-e551-20a40de58977/mzaf_17017106144670479479.plus.aac.p.m4a' },
  { id: 14, title: 'Happy Hour', album: 'Nome e cognome', year: '2005', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/40/de/d3/40ded386-6f80-c542-e925-8906908c1ca3/mzaf_10362256920164926112.plus.aac.p.m4a' },
  { id: 15, title: 'A modo tuo', album: 'Giro del mondo', year: '2015', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/7b/76/14/7b7614e3-2c9e-652a-47de-1ab53f44eb56/mzaf_8891586222141813105.plus.aac.p.m4a' },
  { id: 16, title: 'Le donne lo sanno', album: 'Nome e cognome', year: '2005', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/52/59/d6/5259d6c8-670a-d0cf-619a-1c4eb95e3ba3/mzaf_17573185196129556323.plus.aac.p.m4a' },
  { id: 17, title: 'Tutti vogliono viaggiare in prima', album: 'Fuori come va?', year: '2002', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/02/cf/50/02cf500b-f265-6bbe-bb2f-7d0094627475/mzaf_17797462118202090050.plus.aac.p.m4a' },
  { id: 18, title: 'Eri bellissima', album: 'Fuori come va?', year: '2002', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/dd/30/3c/dd303c9b-4796-c472-618a-e548b0673e07/mzaf_4641479405503910679.plus.aac.p.m4a' },
  { id: 19, title: 'Miss Mondo \'99', album: 'Miss Mondo', year: '1999', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/bc/16/a4/bc16a48a-d231-0599-eda5-57b45b13e503/mzaf_9731544181188872601.plus.aac.p.m4a' },
  { id: 20, title: 'Si viene e si va', album: 'Miss Mondo', year: '1999', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/9a/ad/6c/9aad6c42-23c2-9d04-c900-a1863bc4677a/mzaf_15116816814519796856.plus.aac.p.m4a' },
  { id: 21, title: 'Il mio nome è mai più', album: 'Il mio nome è mai più', year: '1999', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/21/af/7821afc7-8841-1cad-068f-5c9b2911a2f8/mzaf_16184304458355676717.plus.aac.p.m4a' },
  { id: 22, title: 'Metti in circolo il tuo amore', album: 'Buon compleanno Elvis', year: '1995', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e2/24/64/e2246427-8f53-f570-6205-55e4cae46d19/mzaf_18084838567145434920.plus.aac.p.m4a' },
  { id: 23, title: 'Voglio volere', album: 'Fuori come va?', year: '2002', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e6/b8/51/e6b8513f-b3d2-8ad3-0a44-1d174a4d4b7c/mzaf_35124585957876085.plus.aac.p.m4a' },
  { id: 24, title: 'Niente paura', album: 'Primo tempo', year: '2007', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c8/95/01/c8950184-e757-2e7f-8ad2-0edfd6aed93e/mzaf_4589939759989489765.plus.aac.p.m4a' },
  { id: 25, title: 'Buonanotte all\'Italia', album: 'Primo tempo', year: '2007', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/3b/d5/d7/3bd5d7a2-be35-6662-14f5-18e131c6487a/mzaf_401796534995755693.plus.aac.p.m4a' },
  { id: 26, title: 'Il centro del mondo', album: 'Secondo tempo', year: '2008', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b1/e2/6c/b1e26c76-7bc3-4cf0-7838-ab7e9c7dbe83/mzaf_15759055730758409964.plus.aac.p.m4a' },
  { id: 27, title: 'Un colpo all\'anima', album: 'Arrivederci, mostro!', year: '2010', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d5/47/45/d547459f-e8a5-ec6a-530c-34b804a94393/mzaf_3816775184970153149.plus.aac.p.m4a' },
  { id: 28, title: 'Quella che non sei', album: 'Buon compleanno Elvis', year: '1995', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/86/43/6c/86436ce5-89e9-470e-f915-c8a466df0111/mzaf_10423169815136228505.plus.aac.p.m4a' },
  { id: 29, title: 'Ti sento', album: 'Fuori come va?', year: '2002', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c6/d0/52/c6d052f6-969a-6bf7-ef31-029ffbd33e54/mzaf_11175957514163245871.plus.aac.p.m4a' },
  { id: 30, title: 'Almeno credo', album: 'Miss Mondo', year: '1999', preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a1/51/88/a1518865-c8c7-7134-32f0-e3402a688618/mzaf_13500857065611682459.plus.aac.p.m4a' },
];

export default function Canzoni() {
  const [currentSong, setCurrentSong] = useState<(typeof songs)[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(30); // iTunes previews are usually 30s
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element if it doesn't exist
    if (!audioRef.current) {
      audioRef.current = new Audio();
      
      audioRef.current.addEventListener('timeupdate', () => {
        if (audioRef.current) {
          setProgress(audioRef.current.currentTime);
        }
      });

      audioRef.current.addEventListener('loadedmetadata', () => {
        if (audioRef.current) {
          setAudioDuration(audioRef.current.duration);
        }
      });

      audioRef.current.addEventListener('ended', () => {
        setIsPlaying(false);
        setProgress(0);
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handlePlay = (song: typeof songs[0]) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      if (audioRef.current) {
        audioRef.current.src = song.preview;
        audioRef.current.currentTime = 0;
      }
      setCurrentSong(song);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * audioDuration;
    audioRef.current.currentTime = newTime;
    setProgress(newTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Header Section */}
      <section className="relative w-full py-24 bg-liga-dark border-b border-white/10 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/4/44/LigabueL72012Pugno.jpg")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 z-10 text-center">
          <h1 className="font-heading text-6xl md:text-8xl tracking-wider mb-4">LE CANZONI</h1>
          <p className="text-liga-red font-script text-3xl md:text-4xl">Le 30 canzoni più famose in anteprima (30 secondi)</p>
        </div>
      </section>

      {/* Songs List */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex flex-col space-y-2">
          {/* Table Header */}
          <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-white/10 mb-4">
            <div className="w-12 text-center">#</div>
            <div>Titolo</div>
            <div className="hidden md:block w-48">Album</div>
            <div className="w-16 text-right">Durata</div>
          </div>

          {/* Table Rows */}
          {songs.map((song, index) => (
            <div 
              key={song.id}
              className={`grid grid-cols-[auto_1fr_auto_auto] gap-4 px-4 py-4 items-center group cursor-pointer transition-colors border-b border-white/5 hover:bg-white/5 ${currentSong?.id === song.id ? 'bg-white/10 border-liga-red/30' : ''}`}
              onClick={() => handlePlay(song)}
            >
              <div className="w-12 flex justify-center text-gray-400 group-hover:text-white relative">
                {currentSong?.id === song.id && isPlaying ? (
                  <Music size={16} className="text-liga-red animate-pulse" />
                ) : (
                  <span className="group-hover:hidden">{index + 1}</span>
                )}
                <Play size={16} fill="currentColor" className={`hidden group-hover:block ${currentSong?.id === song.id && isPlaying ? '!hidden' : ''}`} />
              </div>
              
              <div className="flex flex-col">
                <span className={`font-bold ${currentSong?.id === song.id ? 'text-liga-red' : 'text-white'}`}>
                  {song.title}
                </span>
                <span className="text-xs text-gray-400 md:hidden mt-1">{song.album} ({song.year})</span>
              </div>
              
              <div className="hidden md:block w-48 text-sm text-gray-400">
                {song.album}
              </div>
              
              <div className="w-16 text-right text-sm text-gray-400">
                0:30
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global Audio Player (Fixed Bottom) */}
      {currentSong && (
        <div className="fixed bottom-0 left-0 w-full bg-liga-gray border-t border-liga-red/50 px-4 py-4 z-50 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          {/* Progress Bar Background */}
          <div className="absolute top-0 left-0 w-full h-1 bg-black">
            <div 
              className="h-full bg-liga-red transition-all duration-300 ease-linear"
              style={{ width: `${(progress / audioDuration) * 100}%` }}
            ></div>
          </div>

          <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
            {/* Song Info */}
            <div className="flex items-center gap-4 w-1/3">
              <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center shrink-0">
                <Music size={20} className="text-liga-red" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="font-bold text-white truncate">{currentSong.title}</span>
                <span className="text-xs text-gray-400 truncate">{currentSong.album} ({currentSong.year})</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col items-center w-1/3">
              <div className="flex items-center gap-6">
                <button 
                  className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-liga-red hover:text-white hover:scale-105 transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isPlaying && progress >= audioDuration) {
                      if (audioRef.current) audioRef.current.currentTime = 0;
                      setProgress(0);
                    }
                    setIsPlaying(!isPlaying);
                  }}
                >
                  {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                </button>
              </div>
              <div className="flex items-center gap-3 mt-2 text-xs font-mono text-gray-400 w-full max-w-md">
                <span>{formatTime(progress)}</span>
                <div className="flex-1 h-1 bg-black rounded-full overflow-hidden relative cursor-pointer" onClick={handleSeek}>
                  <div 
                    className="absolute top-0 left-0 h-full bg-white transition-all duration-300 ease-linear"
                    style={{ width: `${(progress / audioDuration) * 100}%` }}
                  ></div>
                </div>
                <span>{formatTime(audioDuration || 30)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 w-1/3 text-gray-400">
              <button className="hover:text-liga-red transition-colors">
                <Heart size={20} />
              </button>
              <button className="hover:text-white transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
