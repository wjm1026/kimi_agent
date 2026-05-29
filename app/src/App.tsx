import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Knowledge from './pages/Knowledge';
import HeritageMap from './pages/HeritageMap';
import ChengduArt from './pages/ChengduArt';
import BasinGalleries from './pages/BasinGalleries';
import Interactive from './pages/Interactive';
import Research from './pages/Research';

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/heritage" element={<HeritageMap />} />
          <Route path="/chengdu-art" element={<ChengduArt />} />
          <Route path="/basin-galleries" element={<BasinGalleries />} />
          <Route path="/interactive" element={<Interactive />} />
          <Route path="/research" element={<Research />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
