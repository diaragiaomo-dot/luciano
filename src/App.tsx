import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Canzoni from './pages/Canzoni';

// Placeholder component for other routes
function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h1 className="text-5xl font-heading tracking-wider mb-4 text-white uppercase">{title}</h1>
      <p className="text-gray-400 max-w-lg mx-auto">
        Questa sezione è attualmente in fase di sviluppo. Torna presto per scoprire nuovi contenuti!
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="biografia" element={<Placeholder title="Biografia" />} />
          <Route path="discografia" element={<Placeholder title="Discografia" />} />
          <Route path="canzoni" element={<Canzoni />} />
          <Route path="tour" element={<Placeholder title="Tour e Concerti" />} />
          <Route path="foto" element={<Placeholder title="Galleria Fotografica" />} />
          <Route path="video" element={<Placeholder title="Video" />} />
          <Route path="news" element={<Placeholder title="News" />} />
          <Route path="fanclub" element={<Placeholder title="Fan Club" />} />
          <Route path="contatti" element={<Placeholder title="Contatti" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

