// components/HeroBanner.js
import React, { useState } from 'react';

const HeroBanner = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    adults: '1',
    children: '0'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newTab = window.open('', '_blank');
    const nights = formData.checkIn && formData.checkOut 
      ? Math.ceil((new Date(formData.checkOut) - new Date(formData.checkIn)) / (1000 * 60 * 60 * 24))
      : 0;
    
    newTab.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Search Results - Kinsley Hotel</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <style>
          :root {
            --primary-blue: #0c1b4d;
            --secondary-blue: #1a237e;
            --accent-gold: #ffd700;
            --light-gold: #ffecb3;
            --light-gray: #f8f9fa;
            --text-dark: #333;
            --text-light: #666;
          }
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            background: #fff;
            color: var(--text-dark);
            line-height: 1.6;
          }
          
          /* Kinsley Banner */
          .knsl-banner-simple {
            position: relative;
            background: linear-gradient(135deg, var(--primary-blue) 0%, var(--secondary-blue) 100%);
            color: white;
            padding: 120px 0 80px;
            overflow: hidden;
            min-height: 400px;
            display: flex;
            align-items: center;
          }
          
          .knsl-deco-left, .knsl-deco-right {
            position: absolute;
            height: 300px;
            opacity: 0.15;
            bottom: 0;
            pointer-events: none;
          }
          
          .knsl-deco-left { left: 0; }
          .knsl-deco-right { right: 0; transform: scaleX(-1); }
          
          .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
          .row { display: flex; flex-wrap: wrap; margin: 0 -15px; }
          .col-lg-12 { width: 100%; padding: 0 15px; }
          .knsl-center { text-align: center; }
          
          .knsl-title--h {
            font-size: 3.5rem;
            font-weight: 700;
            margin-bottom: 1rem;
            display: inline-block;
          }
          
          .knsl-h1-inner span {
            background: linear-gradient(120deg, var(--accent-gold) 0%, var(--light-gold) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .knsl-breadcrumbs {
            list-style: none;
            display: flex;
            justify-content: center;
            gap: 10px;
            font-size: 14px;
            margin-top: 20px;
          }
          
          .knsl-breadcrumbs li { display: flex; align-items: center; }
          .knsl-breadcrumbs li:not(:last-child):after {
            content: "›";
            margin-left: 10px;
            color: var(--accent-gold);
          }
          
          .knsl-breadcrumbs a {
            color: white;
            text-decoration: none;
            transition: color 0.3s;
          }
          
          .knsl-breadcrumbs a:hover { color: var(--accent-gold); }
          .tst-active a { color: var(--accent-gold); }
          
          /* Search Results Layout */
          .search-results-container {
            display: flex;
            gap: 30px;
            padding: 60px 20px;
            max-width: 1200px;
            margin: 0 auto;
          }
          
          .results-main {
            flex: 2;
          }
          
          .results-sidebar {
            flex: 1;
          }
          
          /* Room Cards */
          .room-card {
            background: white;
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            border: 1px solid #eaeaea;
            transition: all 0.3s ease;
          }
          
          .room-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          }
          
          .room-image {
            width: 100%;
            height: 280px;
            overflow: hidden;
            position: relative;
          }
          
          .room-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
          }
          
          .room-card:hover .room-image img {
            transform: scale(1.05);
          }
          
          .room-badge {
            position: absolute;
            top: 15px;
            right: 15px;
            background: var(--accent-gold);
            color: var(--primary-blue);
            padding: 8px 20px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 0.9rem;
            z-index: 2;
          }
          
          .room-content {
            padding: 30px;
          }
          
          .room-title {
            font-size: 1.8rem;
            color: var(--primary-blue);
            margin-bottom: 15px;
            font-weight: 700;
          }
          
          .room-title a {
            color: inherit;
            text-decoration: none;
            transition: color 0.3s;
          }
          
          .room-title a:hover {
            color: var(--secondary-blue);
          }
          
          .room-description {
            color: var(--text-light);
            margin-bottom: 20px;
            font-size: 0.95rem;
            line-height: 1.7;
          }
          
          .room-features {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-bottom: 25px;
            padding-bottom: 25px;
            border-bottom: 1px solid #eee;
          }
          
          .feature {
            display: flex;
            align-items: center;
            gap: 8px;
            color: var(--text-dark);
            font-size: 0.9rem;
          }
          
          .feature i {
            color: var(--primary-blue);
            font-size: 1rem;
          }
          
          .room-details {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 20px;
          }
          
          .room-price {
            text-align: left;
          }
          
          .price-amount {
            font-size: 2rem;
            font-weight: 700;
            color: var(--primary-blue);
            line-height: 1;
          }
          
          .price-period {
            font-size: 0.9rem;
            color: var(--text-light);
            margin-top: 5px;
          }
          
          .book-button {
            background: linear-gradient(135deg, var(--primary-blue) 0%, var(--secondary-blue) 100%);
            color: white;
            border: none;
            padding: 14px 35px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          
          .book-button:hover {
            background: linear-gradient(135deg, var(--secondary-blue) 0%, var(--primary-blue) 100%);
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(12, 27, 77, 0.2);
          }
          
          /* Search Summary */
          .search-summary {
            background: white;
            border-radius: 12px;
            padding: 30px;
            margin-bottom: 40px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            border-left: 4px solid var(--primary-blue);
          }
          
          .summary-title {
            font-size: 1.5rem;
            color: var(--primary-blue);
            margin-bottom: 25px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          
          .summary-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 20px;
          }
          
          .summary-item {
            background: var(--light-gray);
            padding: 20px;
            border-radius: 8px;
          }
          
          .summary-label {
            font-size: 0.85rem;
            color: var(--text-light);
            margin-bottom: 8px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          
          .summary-value {
            font-size: 1.2rem;
            font-weight: 600;
            color: var(--primary-blue);
          }
          
          /* Sidebar */
          .sidebar-section {
            background: white;
            border-radius: 12px;
            padding: 30px;
            margin-bottom: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          }
          
          .section-title {
            font-size: 1.5rem;
            color: var(--primary-blue);
            margin-bottom: 25px;
            padding-bottom: 15px;
            border-bottom: 2px solid var(--accent-gold);
          }
          
          /* Contact Info */
          .contact-info {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }
          
          .contact-item {
            display: flex;
            align-items: flex-start;
            gap: 15px;
            padding: 20px;
            background: var(--light-gray);
            border-radius: 8px;
            transition: all 0.3s;
          }
          
          .contact-item:hover {
            background: white;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          }
          
          .contact-icon {
            width: 50px;
            height: 50px;
            background: var(--accent-gold);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--primary-blue);
            font-size: 1.2rem;
            flex-shrink: 0;
          }
          
          .contact-details h4 {
            color: var(--primary-blue);
            margin-bottom: 5px;
            font-size: 1.1rem;
          }
          
          .contact-details p {
            color: var(--text-light);
            font-size: 0.95rem;
          }
          
          /* Contact Form */
          .contact-form {
            width: 100%;
          }
          
          .form-group {
            margin-bottom: 20px;
          }
          
          .form-control {
            width: 100%;
            padding: 14px 20px;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-size: 1rem;
            transition: all 0.3s;
          }
          
          .form-control:focus {
            outline: none;
            border-color: var(--primary-blue);
            box-shadow: 0 0 0 3px rgba(12, 27, 77, 0.1);
          }
          
          textarea.form-control {
            min-height: 150px;
            resize: vertical;
          }
          
          .submit-button {
            background: linear-gradient(135deg, var(--accent-gold) 0%, var(--light-gold) 100%);
            color: var(--primary-blue);
            border: none;
            padding: 15px 40px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
            width: 100%;
          }
          
          .submit-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(255, 215, 0, 0.2);
          }
          
          .privacy-note {
            font-size: 0.85rem;
            color: var(--text-light);
            margin-top: 15px;
            text-align: center;
          }
          
          /* Responsive */
          @media (max-width: 992px) {
            .search-results-container {
              flex-direction: column;
            }
            
            .knsl-title--h {
              font-size: 2.5rem;
            }
          }
          
          @media (max-width: 768px) {
            .knsl-banner-simple {
              padding: 80px 0 60px;
            }
            
            .knsl-title--h {
              font-size: 2rem;
            }
            
            .room-details {
              flex-direction: column;
              gap: 20px;
              text-align: center;
            }
            
            .summary-grid {
              grid-template-columns: 1fr;
            }
          }
          
          /* Animation */
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .fade-in-up {
            animation: fadeInUp 0.6s ease forwards;
          }
        </style>
      </head>
      <body>
        <!-- Kinsley Banner -->
        <section class="knsl-banner-simple">
          <img src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" class="knsl-deco-left" alt="palm">
          <img src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" class="knsl-deco-right" alt="palm">
          
          <div class="container">
            <div class="row">
              <div class="col-lg-12">
                <div class="knsl-center knsl-title-frame">
                  <h1 class="knsl-title--h knsl-h1-inner">
                    <span>Search Results</span>
                  </h1>
                  <ul class="knsl-breadcrumbs">
                    <li><a href="#" onclick="window.opener.focus(); window.close(); return false;">Home</a></li>
                    <li class="tst-active"><a>Search Results</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <!-- Main Content -->
        <div class="search-results-container">
          <!-- Left Column - Results -->
          <div class="results-main">
            <!-- Search Summary -->
            <div class="search-summary fade-in-up">
              <h2 class="summary-title">
                <i class="fas fa-search"></i>
                Your Search Summary
              </h2>
              <div class="summary-grid">
                <div class="summary-item">
                  <div class="summary-label">Check-in Date</div>
                  <div class="summary-value">${formData.checkIn || 'Not selected'}</div>
                </div>
                <div class="summary-item">
                  <div class="summary-label">Check-out Date</div>
                  <div class="summary-value">${formData.checkOut || 'Not selected'}</div>
                </div>
                <div class="summary-item">
                  <div class="summary-label">Duration</div>
                  <div class="summary-value">${nights} ${nights === 1 ? 'Night' : 'Nights'}</div>
                </div>
                <div class="summary-item">
                  <div class="summary-label">Guests</div>
                  <div class="summary-value">${parseInt(formData.adults) + parseInt(formData.children)} Total (${formData.adults}A, ${formData.children}C)</div>
                </div>
              </div>
              <p style="text-align: center; color: #666; font-size: 0.95rem;">
                <i class="fas fa-info-circle"></i> Found 3 available rooms matching your criteria
              </p>
            </div>
            
            <!-- Room 1: Deluxe Suite -->
            <div class="room-card fade-in-up" style="animation-delay: 0.1s">
              <div class="room-image">
                <div class="room-badge">Most Popular</div>
                <img src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-8.jpg" alt="Deluxe Suite">
              </div>
              <div class="room-content">
                <h2 class="room-title">
                  <a href="#">Deluxe Suite</a>
                </h2>
                <p class="room-description">
                  Spacious suite with king-size bed, stunning ocean view, private balcony, and premium amenities. 
                  Perfect for a luxurious stay experience with all modern comforts.
                </p>
                <div class="room-features">
                  <div class="feature"><i class="fas fa-user-friends"></i> Sleeps 2</div>
                  <div class="feature"><i class="fas fa-ruler-combined"></i> 45 m²</div>
                  <div class="feature"><i class="fas fa-wifi"></i> Free WiFi</div>
                  <div class="feature"><i class="fas fa-swimming-pool"></i> Pool View</div>
                </div>
                <div class="room-details">
                  <div class="room-price">
                    <div class="price-amount">$${(nights * 250).toFixed(2)}</div>
                    <div class="price-period">for ${nights} nights</div>
                  </div>
                  <button class="book-button" onclick="bookRoom('Deluxe Suite', ${nights * 250})">
                    <i class="fas fa-calendar-check"></i> Book Now
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Room 2: Premium Room -->
            <div class="room-card fade-in-up" style="animation-delay: 0.2s">
              <div class="room-image">
                <div class="room-badge">Best Value</div>
                <img src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-6.jpg" alt="Premium Room">
              </div>
              <div class="room-content">
                <h2 class="room-title">
                  <a href="#">Premium Room</a>
                </h2>
                <p class="room-description">
                  Comfortable room with garden view, queen-size bed, modern bathroom, and all essential amenities 
                  for a pleasant stay. Perfect for couples and business travelers.
                </p>
                <div class="room-features">
                  <div class="feature"><i class="fas fa-user-friends"></i> Sleeps 2</div>
                  <div class="feature"><i class="fas fa-ruler-combined"></i> 35 m²</div>
                  <div class="feature"><i class="fas fa-coffee"></i> Breakfast</div>
                  <div class="feature"><i class="fas fa-parking"></i> Free Parking</div>
                </div>
                <div class="room-details">
                  <div class="room-price">
                    <div class="price-amount">$${(nights * 180).toFixed(2)}</div>
                    <div class="price-period">for ${nights} nights</div>
                  </div>
                  <button class="book-button" onclick="bookRoom('Premium Room', ${nights * 180})">
                    <i class="fas fa-calendar-check"></i> Book Now
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Room 3: Family Suite -->
            <div class="room-card fade-in-up" style="animation-delay: 0.3s">
              <div class="room-image">
                <div class="room-badge">Family Choice</div>
                <img src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-12.jpg" alt="Family Suite">
              </div>
              <div class="room-content">
                <h2 class="room-title">
                  <a href="#">Family Suite</a>
                </h2>
                <p class="room-description">
                  Perfect for families, with two separate bedrooms, living area, kitchenette, and children's 
                  entertainment options included. Spacious and comfortable for the whole family.
                </p>
                <div class="room-features">
                  <div class="feature"><i class="fas fa-user-friends"></i> Sleeps 4</div>
                  <div class="feature"><i class="fas fa-ruler-combined"></i> 65 m²</div>
                  <div class="feature"><i class="fas fa-utensils"></i> Kitchenette</div>
                  <div class="feature"><i class="fas fa-tv"></i> Smart TV</div>
                </div>
                <div class="room-details">
                  <div class="room-price">
                    <div class="price-amount">$${(nights * 350).toFixed(2)}</div>
                    <div class="price-period">for ${nights} nights</div>
                  </div>
                  <button class="book-button" onclick="bookRoom('Family Suite', ${nights * 350})">
                    <i class="fas fa-calendar-check"></i> Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Right Column - Sidebar -->
          <div class="results-sidebar">
            <!-- Contact Information -->
            <div class="sidebar-section fade-in-up" style="animation-delay: 0.4s">
              <h3 class="section-title">
                <i class="fas fa-question-circle"></i> Need Help?
              </h3>
              <div class="contact-info">
                <div class="contact-item">
                  <div class="contact-icon">
                    <i class="fas fa-map-marker-alt"></i>
                  </div>
                  <div class="contact-details">
                    <h4>Our Location</h4>
                    <p>Santo Domingo 9479 Magarto st.</p>
                  </div>
                </div>
                <div class="contact-item">
                  <div class="contact-icon">
                    <i class="fas fa-phone-alt"></i>
                  </div>
                  <div class="contact-details">
                    <h4>Call Us</h4>
                    <p>+93 (736) 688 84 84</p>
                  </div>
                </div>
                <div class="contact-item">
                  <div class="contact-icon">
                    <i class="fas fa-envelope"></i>
                  </div>
                  <div class="contact-details">
                    <h4>Email Us</h4>
                    <p>kinsley.inbox@mail.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Contact Form -->
            <div class="sidebar-section fade-in-up" style="animation-delay: 0.5s">
              <h3 class="section-title">
                <i class="fas fa-envelope"></i> Send Message
              </h3>
              <form class="contact-form" id="contactForm">
                <div class="form-group">
                  <input type="text" class="form-control" placeholder="Your Name" required>
                </div>
                <div class="form-group">
                  <input type="email" class="form-control" placeholder="Your Email" required>
                </div>
                <div class="form-group">
                  <textarea class="form-control" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" class="submit-button">
                  <i class="fas fa-paper-plane"></i> Send Message
                </button>
                <p class="privacy-note">
                  <i class="fas fa-shield-alt"></i> Your information is secure with us
                </p>
              </form>
            </div>
            
            <!-- Quick Actions -->
            <div class="sidebar-section fade-in-up" style="animation-delay: 0.6s">
              <h3 class="section-title">
                <i class="fas fa-bolt"></i> Quick Actions
              </h3>
              <div style="display: flex; flex-direction: column; gap: 15px;">
                <button class="book-button" onclick="window.print()" style="background: #f8f9fa; color: var(--primary-blue);">
                  <i class="fas fa-print"></i> Print Results
                </button>
                <button class="book-button" onclick="window.close()" style="background: var(--accent-gold); color: var(--primary-blue);">
                  <i class="fas fa-times"></i> Close Window
                </button>
                <button class="book-button" onclick="window.opener && window.opener.focus(); window.close();" 
                        style="background: var(--light-gray); color: var(--primary-blue);">
                  <i class="fas fa-arrow-left"></i> Back to Search
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <script>
          // Initialize animations
          document.addEventListener('DOMContentLoaded', function() {
            // Focus window
            window.focus();
            
            // Add smooth scroll
            const fadeElements = document.querySelectorAll('.fade-in-up');
            fadeElements.forEach((el, index) => {
              el.style.opacity = '0';
              setTimeout(() => {
                el.style.transition = 'all 0.6s ease';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
              }, 100 * index);
            });
            
            // Handle contact form
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
              contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Thank you for your message! We will respond within 24 hours.');
                this.reset();
              });
            }
          });
          
          // Booking function
          function bookRoom(roomName, price) {
            const checkIn = "${formData.checkIn}";
            const checkOut = "${formData.checkOut}";
            const guests = "${parseInt(formData.adults) + parseInt(formData.children)}";
            
            const confirmation = confirm(
              \`Confirm Booking:\\n\\n\` +
              \`Room: \${roomName}\\n\` +
              \`Check-in: \${checkIn}\\n\` +
              \`Check-out: \${checkOut}\\n\` +
              \`Guests: \${guests}\\n\` +
              \`Total: $\${price.toFixed(2)}\\n\\n\` +
              \`Proceed with booking?\`
            );
            
            if (confirmation) {
              alert(\`Booking confirmed for \${roomName}!\\n\\nWe'll send a confirmation email shortly.\`);
            }
          }
          
          // Generate booking reference
          function generateBookingRef() {
            return 'KIN-' + Date.now().toString().slice(-8);
          }
        </script>
      </body>
      </html>
    `);
    
    newTab.document.close();
    newTab.focus();
  };

  return (
    <section className="relative min-h-screen bg-cover bg-center" 
             style={{backgroundImage: 'url(https://kinsley.bslthemes.com/wp-content/uploads/2021/08/img-banner-2-scaled-1-1920x1315.jpg)'}}>
      
      <div className="absolute inset-0 bg-opacity-50"></div>
      
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="text-center w-full pt-30 pb-20">
          {/* Stars */}
          <div className="flex justify-center space-x-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            ))}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Welcome to <span className="text-yellow-400">Kinsley</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto">
            Experience luxury and comfort at our premium hotel. Book your perfect stay today.
          </p>

          {/* Booking Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Find Your Perfect Room</h2>
              <p className="text-gray-600 mt-2">Search and book available rooms in seconds</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Check-in */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <i className="fas fa-calendar-check mr-2 text-blue-600"></i>
                    Check-in Date *
                  </label>
                  <div className="relative">
                    <input 
                      type="date" 
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      required
                    />
                    <i className="fas fa-calendar-alt absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  </div>
                </div>
                
                {/* Check-out */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <i className="fas fa-calendar-times mr-2 text-blue-600"></i>
                    Check-out Date *
                  </label>
                  <div className="relative">
                    <input 
                      type="date" 
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      required
                    />
                    <i className="fas fa-calendar-alt absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  </div>
                </div>
                
                {/* Adults */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <i className="fas fa-user mr-2 text-blue-600"></i>
                    Adults
                  </label>
                  <div className="relative">
                    <select 
                      name="adults"
                      value={formData.adults}
                      onChange={handleChange}
                      className="w-full p-4 pl-12 appearance-none border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white"
                    >
                      {[...Array(30)].map((_, i) => (
                        <option key={i} value={i + 1}>{i + 1} Adult{i !== 0 ? 's' : ''}</option>
                      ))}
                    </select>
                    <i className="fas fa-chevron-down absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  </div>
                </div>
                
                {/* Children */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <i className="fas fa-child mr-2 text-blue-600"></i>
                    Children
                  </label>
                  <div className="relative">
                    <select 
                      name="children"
                      value={formData.children}
                      onChange={handleChange}
                      className="w-full p-4 pl-12 appearance-none border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white"
                    >
                      {[...Array(11)].map((_, i) => (
                        <option key={i} value={i}>{i} Child{i !== 1 ? 'ren' : ''}</option>
                      ))}
                    </select>
                    <i className="fas fa-chevron-down absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  </div>
                </div>
              </div>
              
              {/* Submit Button */}
              <div className="pt-6">
                <button 
                  type="submit"
                  className="w-full bg-linear-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white py-5 rounded-xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex items-center justify-center group"
                >
                  <i className="fas fa-search mr-3 group-hover:scale-110 transition-transform"></i>
                  Search Available Rooms
                  <i className="fas fa-external-link-alt ml-3 opacity-0 group-hover:opacity-100 transition-opacity"></i>
                </button>
                <p className="text-center text-black text-sm mt-4">
                  <i className="fas fa-info-circle mr-1"></i>
                  Opens search results in a new tab with interactive booking interface
                </p>
              </div>
            </form>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">50+</div>
                <div className="text-sm text-black">Rooms</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">24/7</div>
                <div className="text-sm text-black">Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">4.9</div>
                <div className="text-sm text-black">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">100%</div>
                <div className="text-sm text-black">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;