/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Reports from './pages/Reports';
import ArticlePage from './pages/Article';
import Faq from './pages/Faq';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import AdminFaq from './pages/AdminFaq';
import AdminEdit from './pages/AdminEdit';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="antialiased min-h-screen flex flex-col relative">
        <Header />
        <main className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/article/:slug" element={<ArticlePage />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/faq" element={<AdminFaq />} />
            <Route path="/admin/edit/:id" element={<AdminEdit />} />
          </Routes>
        </main>
        
        <Link to="/contact" className="fixed bottom-6 right-6 bg-neon text-darker font-bold py-3 px-6 rounded-full shadow-[0_0_20px_rgba(102,252,241,0.5)] hover:bg-white transition hover:scale-105 z-50 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
          <span>聯繫我們</span>
        </Link>
        
        <Footer />
      </div>
    </Router>
  );
}
