// components/Testimonials.js
import React, { useState, useRef, useEffect } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const testimonialRef = useRef(null);

  const testimonials = [
    {
      name: 'Oscar Newman',
      location: 'From Poland',
      avatar: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-1-140x140.jpg',
      text: 'Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?'
    },
    {
      name: 'Emma Trueman',
      location: 'From Poland',
      avatar: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-2-140x140.jpg',
      text: 'Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?'
    },
    {
      name: 'Viktoria Freeman',
      location: 'From Ukraine',
      avatar: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-3-scaled-1-140x140.jpg',
      text: 'Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?'
    },
    {
      name: 'Paul Oldman',
      location: 'From Spain',
      avatar: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-4-140x140.jpg',
      text: 'Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?'
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  },);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToTestimonial = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const renderStars = () => (
    <div className="flex justify-center md:justify-start gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg 
          key={i} 
          stroke="currentColor" 
          fill="currentColor" 
          strokeWidth="0" 
          viewBox="0 0 576 512" 
          className="text-yellow-400" 
          height="1em" 
          width="1em" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"></path>
        </svg>
      ))}
    </div>
  );

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#ecfafb] relative overflow-hidden">
      {/* Palm Decoration */}
      <img 
        className="absolute left-0 top-1/4 w-32 opacity-20 hidden lg:block" 
        alt="palm" 
        src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
      />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Title Section */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
            Feedback from our Guests
          </h2>
          <div className="max-w-2xl mx-auto mb-6 md:mb-8">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. 
              Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
          </div>
        </div>

        {/* Slider Container */}
        <div className="relative">
          <div className="max-w-4xl mx-auto">
            {/* Slider Wrapper */}
            <div className="overflow-hidden pb-12">
              <div 
                ref={testimonialRef}
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentTestimonial * 100}%)`,
                  transition: isAnimating ? 'transform 0.5s ease' : 'none'
                }}
              >
                {/* Testimonial Slides */}
                {testimonials.map((testimonial, index) => (
                  <div 
                    key={index} 
                    className="w-full shrink-0 px-4"
                  >
                    <div className="bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 p-6 md:p-8 lg:p-10 border border-gray-100">
                      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                        {/* Avatar */}
                        <div className="shrink-0">
                          <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-4 border-white shadow-lg">
                            <img 
                              alt={testimonial.name} 
                              className="w-full h-full object-cover" 
                              loading="lazy" 
                              src={testimonial.avatar}
                            />
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 text-center md:text-left">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                            {testimonial.name}
                          </h3>
                          <div className="text-gray-600 font-medium mb-4 md:mb-6">
                            {testimonial.location}
                          </div>
                          
                          {/* Stars */}
                          {renderStars()}
                          
                          {/* Quote */}
                          <blockquote className="relative">
                            <div className="absolute -top-4 -left-4 text-4xl text-gray-200">"</div>
                            <p className="text-gray-600 leading-relaxed text-base md:text-lg italic pl-4 md:pl-6">
                              {testimonial.text}
                            </p>
                            <div className="absolute -bottom-4 -right-4 text-4xl text-gray-200">"</div>
                          </blockquote>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-between mt-8 md:mt-12 gap-4">
              {/* Pagination Dots */}
              <div className="testimonial-pagination flex justify-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial 
                        ? 'bg-blue-600 scale-125' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center gap-4 md:gap-6">
                <button 
                  onClick={prevTestimonial}
                  className="testimonial-button-prev w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous testimonial"
                  disabled={isAnimating}
                >
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-sm md:text-base" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"></path>
                  </svg>
                </button>
                
                <button 
                  onClick={nextTestimonial}
                  className="testimonial-button-next w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:translate-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next testimonial"
                  disabled={isAnimating}
                >
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-sm md:text-base" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;