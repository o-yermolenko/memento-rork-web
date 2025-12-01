import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Overview } from './pages/Overview';
import { Chapter } from './pages/Chapter';
import { SectionPage } from './pages/Section';
import { Daily } from './pages/Daily';
import { Practices } from './pages/Practices';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/daily" element={<Daily />} />
          <Route path="/practices" element={<Practices />} />
          <Route path="/chapter/:id" element={<Chapter />} />
          <Route path="/chapter/:id/:sectionId" element={<SectionPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
