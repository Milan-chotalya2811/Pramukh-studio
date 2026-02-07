import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import SmoothScroll from './components/SmoothScroll';

// Import Pages
import Home from './pages/Home';
import About from './pages/About';
import Collections from './pages/Collections';
import Partners from './pages/Partners';
import Contact from './pages/Contact';
import Showcase from './pages/Showcase';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Collections', path: '/collections' },
    { name: 'Showcase', path: '/showcase' },
    { name: 'Partners', path: '/partners' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 md:py-6 flex justify-between items-center bg-background/80 backdrop-blur-xl border-b border-foreground/5 text-foreground transition-all duration-300">
      <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter cursor-pointer">
        IRANEYA<span className="text-[10px] align-top text-accent">™</span>
      </Link>

      <div className="hidden lg:flex gap-10 text-[11px] uppercase tracking-[0.2em] font-bold">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`hover:text-accent transition-colors duration-300 ${location.pathname === link.path ? 'text-accent' : 'text-foreground/60'}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden sm:block btn-dark !py-2 !px-5 text-xs">Trade Portal</button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 border border-foreground/10 rounded-full hover:bg-foreground hover:text-background transition-all duration-500 relative z-[60]"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-background z-[55] flex flex-col items-center justify-center p-8 md:p-24 overflow-y-auto"
          >
            <div className="grid md:grid-cols-2 gap-12 md:gap-24 w-full max-w-6xl">
              <div className="space-y-6 md:space-y-8">
                <span className="editorial-label text-foreground/40">Navigation</span>
                <div className="flex flex-col gap-4 md:gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="text-4xl md:text-8xl font-serif hover:italic hover:pl-4 md:hover:pl-8 transition-all duration-500"
                    >
                      {link.name}.
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-between py-8 md:py-12 border-t md:border-t-0 md:border-l border-foreground/10 md:pl-24">
                <div className="space-y-8 md:space-y-12">
                  <div>
                    <span className="editorial-label text-foreground/40">Trade Appointments</span>
                    <p className="text-xl md:text-2xl font-light leading-relaxed">Book a physical visit to our Ahmedabad or Surat showrooms.</p>
                    <button className="mt-6 md:mt-8 text-xs underline underline-offset-8 uppercase tracking-widest">Schedule Now</button>
                  </div>
                  <div className="space-y-4">
                    <span className="editorial-label text-foreground/40">Social</span>
                    <div className="flex gap-6 md:gap-8">
                      <Instagram size={20} className="stroke-foreground opacity-40 hover:opacity-100 transition-opacity cursor-pointer" />
                      <Linkedin size={20} className="stroke-foreground opacity-40 hover:opacity-100 transition-opacity cursor-pointer" />
                      <MessageCircle size={20} className="stroke-foreground opacity-40 hover:opacity-100 transition-opacity cursor-pointer" />
                    </div>
                  </div>
                </div>
                <div className="text-[10px] uppercase tracking-widest opacity-20 mt-12 md:mt-0">
                  Pramukh Studio © 2026. All Rights Reserved.
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-foreground text-background py-32">
    <div className="section-container">
      <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
        <div className="max-w-xl">
          <h2 className="text-7xl mb-12 font-serif">Visit. Evaluate. <br /> Collaborate.</h2>
          <div className="flex flex-col sm:flex-row gap-8">
            <Link to="/contact" className="px-12 py-5 bg-background text-foreground hover:bg-surface transition-colors font-medium text-center">Book Trade Appointment</Link>
            <Link to="/partners" className="px-12 py-5 border border-background/20 hover:border-background transition-colors font-medium text-center">Become a Partner</Link>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-serif mb-12 italic opacity-80 underline underline-offset-4 decoration-1">IRANEYA™</div>
          <div className="space-y-4 text-background/40 uppercase tracking-widest text-[10px] font-medium">
            <p className="hover:text-background transition-colors cursor-pointer">Instagram</p>
            <p className="hover:text-background transition-colors cursor-pointer">LinkedIn</p>
            <p className="hover:text-background transition-colors cursor-pointer">WhatsApp Business</p>
            <p className="hover:text-background transition-colors cursor-pointer">YouTube Presence</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-background/10 text-[10px] uppercase tracking-[0.3em] text-background/20 font-medium">
        <p>© 2026 Pramukh Studio. Built for Global Trade.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </div>
  </footer>
);

function AppContent() {
  return (
    <SmoothScroll>
      <div className="grain" />
      <main className="selection:bg-foreground selection:text-background min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/showcase" element={<Showcase />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Footer />
      </main>
    </SmoothScroll>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
