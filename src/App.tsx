import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import ScrollToTop from './components/ui/ScrollToTop';
import Services from './pages/Services';
import Document from './pages/Document';
import Government from './pages/Government';
import Search from './pages/Search';
import Officials from './pages/Officials';
import Budget from './pages/Budget';
import Projects from './pages/Projects';
import Ordinances from './pages/Ordinances';
import Barangays from './pages/Barangays';
import Contacts from './pages/Contacts';
import About from './pages/About';
import Accessibility from './pages/Accessibility';
import Charter from './pages/Charter';
import CharterService from './pages/CharterService';
import Offices from './pages/Offices';
import OfficeDetail from './pages/OfficeDetail';
import PujRoutesPage from './pages/Routes';
import Tourism from './pages/Tourism';
import { isMeilisearchEnabled } from './lib/meilisearch';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

function App() {
  return (
    <HelmetProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <NuqsAdapter>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/charter" element={<Charter />} />
              <Route
                path="/charter/:deptSlug/:serviceSlug"
                element={<CharterService />}
              />
              <Route path="/offices" element={<Offices />} />
              <Route path="/offices/:officeSlug" element={<OfficeDetail />} />
              <Route path="/routes" element={<PujRoutesPage />} />
              <Route path="/tourism" element={<Tourism />} />
              <Route path="/officials" element={<Officials />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/ordinances" element={<Ordinances />} />
              <Route path="/barangays" element={<Barangays />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/about" element={<About />} />
              <Route path="/accessibility" element={<Accessibility />} />

              <Route path="/services/:category" element={<Services />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/services/:category/:documentSlug"
                element={<Document categoryType="service" />}
              />
              <Route path="/government/:category" element={<Government />} />
              <Route path="/government" element={<Government />} />
              <Route
                path="/government/:category/:documentSlug"
                element={<Document categoryType="government" />}
              />
              {isMeilisearchEnabled && (
                <Route path="/search" element={<Search />} />
              )}
              <Route path="/:lang/:documentSlug" element={<Document />} />
              <Route path="/:documentSlug" element={<Document />} />
            </Routes>
            <Footer />
          </div>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
