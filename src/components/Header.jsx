import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingPopupOpen, setIsBookingPopupOpen] = useState(false);
  const location = useLocation();

  // Form state
  const [formData, setFormData] = useState({
    checkInDate: '',
    checkOutDate: '',
    adults: '1',
    children: '0'
  });

  const menuItems = [
    { name: 'Home', href: '/', page: 'home' },
    { name: 'About', href: '/about', page: 'about' },
    { name: 'Roomes', href: '/roomes', page: 'roomes' },
    { name: 'Restaurant', href: '/restaurant', page: 'restaurant' },
    { name: 'Blogs', href: '/blogs', page: 'blogs' },
    { name: 'Shop', href: '/shop', page: 'shop' },
    { name: 'Contact', href: '/contact', page: 'contact' }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    // Close popup after submission
    setIsBookingPopupOpen(false);
  };

  const handleClosePopup = () => {
    setIsBookingPopupOpen(false);
  };

  // Generate options for dropdowns
  const adultOptions = Array.from({ length: 30 }, (_, i) => i + 1);
  const childrenOptions = Array.from({ length: 11 }, (_, i) => i);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="">
              <Link to="/" className="flex items-center">
                <img
                  className="h-8 w-auto lg:h-10"
                  src="https://kinsley.bslthemes.com/wp-content/uploads/2021/11/logo.png"
                  alt="Kinsley"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className={`font-medium py-2 transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Header Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <button 
                onClick={() => setIsBookingPopupOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 flex items-center transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 384 512">
                  <path d="M336 0H48C21.49 0 0 21.49 0 48v464l192-112 192 112V48c0-26.51-21.49-48-48-48zm0 428.43l-144-84-144 84V54a6 6 0 0 1 6-6h276c3.314 0 6 2.683 6 5.996V428.43z"/>
                </svg>
                Book now
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-gray-200 py-4">
              <nav className="space-y-2">
                {menuItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.href}
                    className={`block py-2 px-4 rounded-lg transition-colors duration-200 ${
                      isActive(item.href)
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsBookingPopupOpen(true);
                  }}
                  className="block w-full text-left py-2 px-4 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
                >
                  Book now
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Booking Popup Modal */}
      {isBookingPopupOpen && (
        <div className="fixed inset-0 bg-black/70 z-60 flex items-center justify-center p-4">
          <div className="knsl-popup-frame knsl-popup-frame-2 bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="knsl-book-form knsl-book-form-v knsl-book-popup p-6 md:p-8">
              {/* Close Button */}
              <button
                onClick={handleClosePopup}
                className="knsl-close-popup absolute top-4 right-4 text-3xl text-gray-400 hover:text-gray-700 rotate-45 w-8 h-8 flex items-center justify-center transition-all duration-200 hover:rotate-135 z-10"
                aria-label="Close booking popup"
              >
                <span className="leading-none">+</span>
              </button>
              
              {/* Title */}
              <h2 className="knsl-mb-40 text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">
                Search your Room
              </h2>
              
              <div className="mphb_sc_search-wrapper">
                <form 
                  method="GET" 
                  className="mphb_sc_search-form space-y-6"
                  onSubmit={handleSubmit}
                >
                  {/* Required fields note */}
                  <p className="mphb-required-fields-tip text-sm text-gray-500 mb-6">
                    <small>
                      Required fields are followed by <abbr title="required" className="text-red-500">*</abbr>
                    </small>
                  </p>
                  
                  {/* Check-in Date */}
                  <div className="mphb_sc_search-check-in-date">
                    <label 
                      htmlFor="mphb_check_in_date" 
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Check-in <abbr title="Formatted as dd/mm/yyyy" className="text-red-500">*</abbr>
                    </label>
                    <input
                      id="mphb_check_in_date"
                      type="date"
                      name="checkInDate"
                      value={formData.checkInDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                      required
                    />
                  </div>
                  
                  {/* Check-out Date */}
                  <div className="mphb_sc_search-check-out-date">
                    <label 
                      htmlFor="mphb_check_out_date" 
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Check-out <abbr title="Formatted as dd/mm/yyyy" className="text-red-500">*</abbr>
                    </label>
                    <input
                      id="mphb_check_out_date"
                      type="date"
                      name="checkOutDate"
                      value={formData.checkOutDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                      required
                    />
                  </div>
                  
                  {/* Adults */}
                  <div className="mphb_sc_search-adults">
                    <label 
                      htmlFor="mphb_adults" 
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Adults
                    </label>
                    <select
                      id="mphb_adults"
                      name="adults"
                      value={formData.adults}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 appearance-none bg-white"
                    >
                      {adultOptions.map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Children */}
                  <div className="mphb_sc_search-children">
                    <label 
                      htmlFor="mphb_children" 
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Children
                    </label>
                    <select
                      id="mphb_children"
                      name="children"
                      value={formData.children}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 appearance-none bg-white"
                    >
                      {childrenOptions.map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Hidden inputs (if needed for form structure) */}
                  <input type="hidden" name="mphb_check_in_date" value={formData.checkInDate} />
                  <input type="hidden" name="mphb_check_out_date" value={formData.checkOutDate} />
                  
                  {/* Submit Button */}
                  <div className="mphb_sc_search-submit-button-wrapper pt-4">
                    <button 
                      type="submit" 
                      className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
                    >
                      Search
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;