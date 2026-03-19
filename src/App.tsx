import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Overview } from './pages/Overview';
import { Chapter } from './pages/Chapter';
import { SectionPage } from './pages/Section';
import { Daily } from './pages/Daily';
import { Practices } from './pages/Practices';
import { Login } from './pages/auth/Login';
import { Callback } from './pages/auth/Callback';
import { Onboarding } from './pages/Onboarding';
import { Session } from './pages/Session';
import { Chapter1ThoughtReframe } from './chapters/Chapter1ThoughtReframe';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes - no layout wrapper */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/callback" element={<Callback />} />

        {/* Full-screen session routes - no layout wrapper */}
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/session" element={<Session />} />

        {/* Interactive chapters - full screen */}
        <Route path="/learn/1" element={<Chapter1ThoughtReframe />} />

        {/* Main app routes with layout */}
        <Route
          path="/*"
          element={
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
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
