import React, { useState, useRef, useEffect } from 'react';

const Roomes = () => {
  const [activeFilter, setActiveFilter] = useState('*');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonialSlide, setTestimonialSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Room data
  const rooms = [
    {
      id: 1,
      title: "Deluxe Room",
      category: "luxe",
      price: 49,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/08/room-1.jpg",
      size: "95ft²",
      adults: 4,
      children: 0,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 2,
      title: "Standard Room",
      category: "economy",
      price: 29,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-2.jpg",
      size: "50ft²",
      adults: 2,
      children: 2,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 3,
      title: "Double Room",
      category: "economy",
      price: 39,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-3.jpg",
      size: "35ft²",
      adults: 2,
      children: 0,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 4,
      title: "Classic Room",
      category: "standard",
      price: 35,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-4.jpg",
      size: "42ft²",
      adults: 3,
      children: 0,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 5,
      title: "Triple Classic Room",
      category: "standard",
      price: 79,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-7.jpg",
      size: "42ft²",
      adults: 3,
      children: 2,
      amenities: ["4 private pools", "Air-conditioning", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 6,
      title: "Business Class Room",
      category: "luxe",
      price: 59,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-8.jpg",
      size: "35ft²",
      adults: 2,
      children: 0,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 7,
      title: "Royal Class Room",
      category: "luxe",
      price: 119,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-6.jpg",
      size: "50ft²",
      adults: 2,
      children: 0,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 8,
      title: "Superior Ocean Room",
      category: "standard",
      price: 19,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-5.jpg",
      size: "95ft²",
      adults: 4,
      children: 0,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    },
    {
      id: 9,
      title: "Economy Classic Room",
      category: "economy",
      price: 27,
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-12.jpg",
      size: "20ft²",
      adults: 2,
      children: 1,
      amenities: ["4 private pools", "Air-conditioned", "Airport transfer", "All inclusive", "Free wi-fi", "Laundry", "Smart TV", "Under protection"],
      description: "Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione rerum necessitatibus ipsa eligendi? Laudantium beatae aut earum ab doloribus tempore veritatis repellat natus illo, veniam quibusdam fugit aspernatur cumque harum quos esse libero nesciunt, molestiae saepe, possimus a suscipit."
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Oscar Newman",
      location: "From Poland",
      avatar: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-1-140x140.jpg",
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    },
    {
      id: 2,
      name: "Emma Trueman",
      location: "From Poland",
      avatar: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-2-140x140.jpg",
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    },
    {
      id: 3,
      name: "Viktoria Freeman",
      location: "From Ukraine",
      avatar: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-3-scaled-1-140x140.jpg",
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    },
    {
      id: 4,
      name: "Paul Oldman",
      location: "From Spain",
      avatar: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-4-140x140.jpg",
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    }
  ];

  const filteredRooms = activeFilter === '*' 
    ? rooms 
    : rooms.filter(room => room.category === activeFilter);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(rooms.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(rooms.length / 3)) % Math.ceil(rooms.length / 3));
  };

  const getVisibleRooms = () => {
    const startIndex = currentSlide * 3;
    return rooms.slice(startIndex, startIndex + 3);
  };

  // Testimonial slider functions
  const testimonialRef = useRef(null);
  const totalTestimonials = testimonials.length;

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  },);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTestimonialSlide((prev) => (prev + 1) % totalTestimonials);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTestimonialSlide((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToTestimonial = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTestimonialSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const renderStars = () => (
    <div className="flex justify-center md:justify-start gap-1 mb-4 md:mb-6">
      {[...Array(5)].map((_, i) => (
        <svg 
          key={i} 
          stroke="currentColor" 
          fill="currentColor" 
          strokeWidth="0" 
          viewBox="0 0 576 512" 
          className="text-yellow-400 opacity-100" 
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
    <div className="min-h-screen bg-white">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-[#ecfafb] py-20 lg:py-28">
        {/* Palm Decorations */}
        <img 
          className="absolute left-0 top-1/4 -translate-y-1/2 opacity-60 w-32 md:w-48 lg:w-64 xl:w-80"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm decoration"
          loading="lazy"
        />
        <img 
          className="absolute right-0 top-1/4 -translate-y-1/2 opacity-60 w-32 md:w-48 lg:w-64 xl:w-80"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm decoration"
          loading="lazy"
        />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="w-full lg:w-10/12 xl:w-8/12 text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
                Choose your Room
              </h1>
              <p className="text-gray-600 mb-8 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                Laborum accusantium libero commodi. Voluptate consequatur itaque expedita accusamus 
                impedit perspiciatis asperiores necessitatibus assumenda magnam ipsa.
              </p>
              <div className="flex justify-center items-center bg-yellow-500 space-x-3 rounded-full text-base md:text-lg border-10 border-white w-fit mx-auto px-5 py-2">
                <a href="/" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Home
                </a>
                <span className="text-gray-300">/</span>
                <span className="text-white font-medium">About</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Grid Section */}
      <section className="py-20 lg:py-28 bg-[#ecfafb] relative">
        {/* Left Palm Decoration */}
        <img 
          className="absolute left-0 top-1/4 opacity-60 w-32 md:w-48 lg:w-64 hidden lg:block"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm decoration"
          loading="lazy"
        />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16 lg:mb-20">
            <button
              onClick={() => setActiveFilter('*')}
              className={`px-5 md:px-6 py-2 md:py-3 rounded-full transition-all duration-200 text-sm md:text-base ${
                activeFilter === '*' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white text-black hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              All Rooms
            </button>
            <button
              onClick={() => setActiveFilter('economy')}
              className={`px-5 md:px-6 py-2 md:py-3 rounded-full transition-all duration-200 text-sm md:text-base ${
                activeFilter === 'economy' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white text-black hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              Economy
            </button>
            <button
              onClick={() => setActiveFilter('luxe')}
              className={`px-5 md:px-6 py-2 md:py-3 rounded-full transition-all duration-200 text-sm md:text-base ${
                activeFilter === 'luxe' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white text-black hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              Luxe
            </button>
            <button
              onClick={() => setActiveFilter('standard')}
              className={`px-5 md:px-6 py-2 md:py-3 rounded-full transition-all duration-200 text-sm md:text-base ${
                activeFilter === 'standard' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white text-black hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              Standard
            </button>
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
            {filteredRooms.map((room) => (
              <div key={room.id} className="bg-white rounded-2xl border-10 border-white transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img 
                    src={room.image} 
                    alt={room.title}
                    className="w-full h-64 lg:h-72 object-cover rounded-lg transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                      room.category === 'luxe' ? 'bg-purple-600' :
                      room.category === 'economy' ? 'bg-green-600' : 'bg-blue-600'
                    }`}>
                      {room.category.charAt(0).toUpperCase() + room.category.slice(1)}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 lg:p-8">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                    {room.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm lg:text-base mb-4 leading-relaxed line-clamp-3">
                    {room.description}
                  </p>
                  
                  <h4 className="font-semibold text-gray-800 mb-4 text-lg">Details</h4>
                  <ul className="text-sm text-gray-600 space-y-2 mb-6">
                    <li className="flex justify-between">
                      <span className="font-medium">Adults:</span>
                      <span>{room.adults}</span>
                    </li>
                    {room.children > 0 && (
                      <li className="flex justify-between">
                        <span className="font-medium">Children:</span>
                        <span>{room.children}</span>
                      </li>
                    )}
                    <li className="flex justify-between">
                      <span className="font-medium">Size:</span>
                      <span>{room.size}</span>
                    </li>
                    <li>
                      <span className="font-medium">Amenities:</span>
                      <span className="ml-2 text-xs lg:text-sm">{room.amenities.slice(0, 3).join(', ')}...</span>
                    </li>
                  </ul>
                  
                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        <strong>Prices start at:</strong>
                      </p>
                      <p className="text-2xl lg:text-3xl font-bold text-blue-600">
                        €{room.price}
                        <span className="text-sm lg:text-base font-normal text-gray-600 ml-2">per night</span>
                      </p>
                    </div>
                    <button className="bg-blue-600 text-white px-6 lg:px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No rooms found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Best Rooms Carousel Section */}
      <section className="py-20 lg:py-28 bg-[#ecfafb] relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Our Best Rooms
            </h2>
            <p className="text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. 
              Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
            <button className="bg-blue-600 text-white px-8 lg:px-10 py-3 lg:py-4 rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 text-lg font-semibold">
              All rooms
            </button>
          </div>

          {/* Simple Carousel */}
          <div className="relative max-w-7xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <div className="flex transition-transform duration-500 ease-in-out">
                {getVisibleRooms().map((room) => (
                  <div key={room.id} className="w-full md:w-1/2 xl:w-1/3 px-4">
                    <div className="bg-white rounded-2xl h-full border-10 border-white">
                      <img 
                        src={room.image} 
                        alt={room.title}
                        className="w-full h-64 lg:h-80 object-cover rounded-lg transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                      <div className="p-6 lg:p-8">
                        <h3 className="text-xl lg:text-2xl font-bold text-gray-800 mb-3">{room.title}</h3>
                        <p className="text-gray-600 text-sm lg:text-base mb-6 line-clamp-2 leading-relaxed">
                          {room.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-2xl lg:text-3xl font-bold text-blue-600">
                              €{room.price}
                              <span className="text-sm lg:text-base font-normal text-gray-600 ml-2">per night</span>
                            </p>
                          </div>
                          <button className="bg-blue-600 text-white px-6 lg:px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold">
                            Book
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Carousel Navigation */}
            <div className="flex justify-center items-center mt-12 space-x-6">
              <button 
                onClick={prevSlide}
                className="bg-white border-2 border-gray-300 p-4 rounded-full hover:bg-gray-50 hover:border-blue-600 transition-all duration-200 shadow-lg"
              >
                <svg className="w-6 h-6 text-gray-600 hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <div className="text-lg text-gray-600 font-semibold">
                <span className="text-blue-600">{currentSlide + 1}</span> / <span>{Math.ceil(rooms.length / 3)}</span>
              </div>
              
              <button 
                onClick={nextSlide}
                className="bg-white border-2 border-gray-300 p-4 rounded-full hover:bg-gray-50 hover:border-blue-600 transition-all duration-200 shadow-lg"
              >
                <svg className="w-6 h-6 text-gray-600 hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials Section with Slider */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#ECFAFB] relative overflow-hidden">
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
                    transform: `translateX(-${testimonialSlide * 100}%)`,
                    transition: isAnimating ? 'transform 0.5s ease' : 'none'
                  }}
                >
                  {/* Testimonial Slides */}
                  {testimonials.map((testimonial, index) => (
                    <div 
                      key={testimonial.id} 
                      className="w-full shrink-0 px-4"
                      data-swiper-slide-index={index}
                    >
                      <div className="bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 p-6 md:p-8 lg:p-10">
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
                        index === testimonialSlide 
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
    </div>
  );
};

export default Roomes;