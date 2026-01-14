// components/BookingPopup.jsx
import React, { useState } from 'react';
import './BookingPopup.css'; // We'll create this CSS file

const BookingPopup = ({ isActive = false, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    checkInDate: '',
    checkOutDate: '',
    adults: 1,
    children: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'adults' || name === 'children' ? parseInt(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
    console.log('Form submitted:', formData);
  };

  const adultOptions = Array.from({ length: 30 }, (_, i) => i + 1);
  const childrenOptions = Array.from({ length: 11 }, (_, i) => i);

  return (
    <div className={`knsl-popup-frame ${isActive ? 'knsl-active' : ''}`} id="booknow">
      <div className="knsl-book-form knsl-book-form-v knsl-book-popup">
        <button 
          className="knsl-close-popup" 
          onClick={onClose}
          aria-label="Close booking form"
        >
          +
        </button>
        
        <h2 className="knsl-mb-40">Search your Room</h2>
        
        <div className="mphb_sc_search-wrapper">
          <form 
            className="mphb_sc_search-form" 
            onSubmit={handleSubmit}
            noValidate
          >
            <p className="mphb-required-fields-tip">
              <small>
                Required fields are followed by <abbr title="required">*</abbr>
              </small>
            </p>

            <div className="form-group mphb_sc_search-check-in-date">
              <label htmlFor="checkInDate">
                Check-in <abbr title="Formatted as dd/mm/yyyy">*</abbr>
              </label>
              <input
                id="checkInDate"
                type="date"
                name="checkInDate"
                value={formData.checkInDate}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="mphb-datepick"
                aria-label="Check-in date"
              />
            </div>

            <div className="form-group mphb_sc_search-check-out-date">
              <label htmlFor="checkOutDate">
                Check-out <abbr title="Formatted as dd/mm/yyyy">*</abbr>
              </label>
              <input
                id="checkOutDate"
                type="date"
                name="checkOutDate"
                value={formData.checkOutDate}
                onChange={handleChange}
                required
                min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                className="mphb-datepick"
                aria-label="Check-out date"
              />
            </div>

            <div className="form-group mphb_sc_search-adults">
              <label htmlFor="adults">Adults</label>
              <select
                id="adults"
                name="adults"
                value={formData.adults}
                onChange={handleChange}
                className="select-dropdown"
                aria-label="Number of adults"
              >
                {adultOptions.map(num => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group mphb_sc_search-children">
              <label htmlFor="children">Children</label>
              <select
                id="children"
                name="children"
                value={formData.children}
                onChange={handleChange}
                className="select-dropdown"
                aria-label="Number of children"
              >
                {childrenOptions.map(num => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div className="mphb_sc_search-submit-button-wrapper">
              <button 
                type="submit" 
                className="button knsl-btn"
                aria-label="Search for available rooms"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingPopup;