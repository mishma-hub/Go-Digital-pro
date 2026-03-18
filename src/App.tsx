import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Services from './Services';
import About from './About';
import Contact from './Contact';
import LandingPage from './LandingPage';
import Strategy from './Strategy';
import { Navbar, Footer } from './components/Layout';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-brand-dark">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/lp" element={<LandingPage />} />
          <Route path="/strategy" element={<Strategy />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
