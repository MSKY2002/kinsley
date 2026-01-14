import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import Features from './components/Features';
import Elementor from './components/Elementor';
import Gallery from './components/Gallery';
import Numbers from './components/Numbers';
import Rooms from './components/Rooms';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import About from './pages/About';
import Roomes from './pages/Rooms';
import Restaurant from './pages/Restaurant';
import Blogs from './pages/Blogs';
import Shop from './pages/Shop';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="font-sans">
        <Header />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={
            <>
              <HeroBanner />
              <Features />
              <Elementor />
              <Gallery />
              <Numbers />
              <Rooms />
              <Services />
              <Testimonials />
              <Blog />
            </>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/roomes" element={<Roomes />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<div>Book Now</div>} />
          <Route path="/cart" element={<div>Cart</div>} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
