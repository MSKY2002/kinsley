import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [testimonialSlide, setTestimonialSlide] = useState(0);
  const [isTestimonialAnimating, setIsTestimonialAnimating] = useState(false);

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
  };

  const handleCloseVideo = () => {
    setIsVideoPlaying(false);
  };

  // Team Members Data
  const teamMembers = [
    {
      id: 1,
      name: "Emma Newman",
      role: "Chief Administrator",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/team-1.jpg",
      social: [
        { platform: "facebook", url: "https://facebook.com/", title: "Facebook" },
        { platform: "instagram", url: "https://instagram.com/", title: "Instagram" },
        { platform: "twitter", url: "https://twitter.com/", title: "Twitter" },
        { platform: "youtube", url: "https://youtube.com/", title: "Youtube" }
      ]
    },
    {
      id: 2,
      name: "Paul Trueman",
      role: "Surfing coach",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/team-2.jpg",
      social: [
        { platform: "facebook", url: "https://facebook.com/", title: "Facebook" },
        { platform: "instagram", url: "https://instagram.com/", title: "Instagram" },
        { platform: "twitter", url: "https://twitter.com/", title: "Twitter" },
        { platform: "youtube", url: "https://youtube.com/", title: "Youtube" }
      ]
    },
    {
      id: 3,
      name: "Viktoria Freeman",
      role: "Masseur",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/team-3.jpg",
      social: [
        { platform: "facebook", url: "https://facebook.com/", title: "Facebook" },
        { platform: "instagram", url: "https://instagram.com/", title: "Instagram" },
        { platform: "twitter", url: "https://twitter.com/", title: "Twitter" },
        { platform: "youtube", url: "https://youtube.com/", title: "Youtube" }
      ]
    },
    {
      id: 4,
      name: "Sofia Oldman",
      role: "Maid",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/team-4.jpg",
      social: [
        { platform: "facebook", url: "https://facebook.com/", title: "Facebook" },
        { platform: "instagram", url: "https://instagram.com/", title: "Instagram" },
        { platform: "twitter", url: "https://twitter.com/", title: "Twitter" },
        { platform: "youtube", url: "https://youtube.com/", title: "Youtube" }
      ]
    }
  ];

  // Testimonials Data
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
    if (isTestimonialAnimating) return;
    setIsTestimonialAnimating(true);
    setTestimonialSlide((prev) => (prev + 1) % totalTestimonials);
    setTimeout(() => setIsTestimonialAnimating(false), 500);
  };

  const prevTestimonial = () => {
    if (isTestimonialAnimating) return;
    setIsTestimonialAnimating(true);
    setTestimonialSlide((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
    setTimeout(() => setIsTestimonialAnimating(false), 500);
  };

  const goToTestimonial = (index) => {
    if (isTestimonialAnimating) return;
    setIsTestimonialAnimating(true);
    setTestimonialSlide(index);
    setTimeout(() => setIsTestimonialAnimating(false), 500);
  };

  // Social Media Icons Component
  const SocialIcon = ({ platform }) => {
    const icons = {
      facebook: (
        <svg aria-hidden="true" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path>
        </svg>
      ),
      instagram: (
        <svg aria-hidden="true" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
        </svg>
      ),
      twitter: (
        <svg aria-hidden="true" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"></path>
        </svg>
      ),
      youtube: (
        <svg aria-hidden="true" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"></path>
        </svg>
      )
    };

    return icons[platform] || null;
  };

  // Render Stars function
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
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-[#ecfafb]">
        <img
          className="absolute top-10 left-0 w-32 h-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />
        <img
          className="absolute top-10 right-0 w-32 h-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />

        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About our Hotel
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
            <div className="flex justify-center space-x-4 text-sm bg-yellow-500 px-6 py-3 rounded-3xl border-7 border-white w-fit mx-auto">
              <Link to="/" className="text-gray-300 hover:text-white">Home</Link>
              <span className="text-white">/</span>
              <span className="text-white">About</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-[#ecfafb]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-1/3 mb-8 lg:mb-0 border-5 border-white">
                <img
                  src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/author-950x909.png"
                  alt="Emma Freeman"
                  className="w-full max-w-sm mx-auto"
                />
              </div>
              <div className="lg:w-2/3 lg:pl-12 border-5 border-white">
                <blockquote className="text-2xl italic text-gray-700 mb-8">
                  "Everyone would like to be treated like at home in the hotel, and at home - like in a hotel. Hospitality is a quality that is made up of primeval simplicity and antique grandeur."
                </blockquote>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                  <div className="mb-4 sm:mb-0 border-5 border-white">
                    <h4 className="text-xl font-bold text-gray-900">Emma Freeman</h4>
                    <p className="text-gray-600">Top Manager</p>
                  </div>
                  <div className='border-5 border-white'>
                  <img
                    src="https://bslthemes.com/import/kinsley/hotel/uploads/2021/12/signature.png"
                    alt="signature"
                    className="h-12"
                  />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#ecfafb]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What We Offer For You
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
            <Link to="/services" className="inline-block bg-blue-600 border-5 border-white text-white px-6 py-3 rounded-full hover:bg-blue-700 hover:text-white transition duration-300">
              Services
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 rro">
            {[
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-1.png', title: 'Airport transfer' },
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-2.png', title: 'All inclusive' },
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-3.png', title: 'Air-conditioned' },
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-4.png', title: 'Under protection' },
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-5.png', title: '4 private pools' },
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-6.png', title: 'Free wi-fi' },
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-7.png', title: 'Smart TV' },
              { icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-8.png', title: 'Laundry' },
            ].map((feature, index) => (
              <div key={index} className="text-center border-10 border-white rounded-sm">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-10 h-10 mx-auto mb-2 mt-2 rounded-lg object-contain"
                />
                <h5 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h5>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Video Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#ECFAFB]">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="bg-white rounded-2xl lg:rounded-3xl shadow-xl overflow-hidden border-8 border-white">
            <div className="flex flex-col lg:flex-row">
              
              {/* Text Content */}
              <div className="lg:w-1/2 p-6 md:p-8 lg:p-12 flex items-center">
                <div className="w-full">
                  <div className="mb-6 md:mb-8">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
                      Start your Amazing Adventure!
                    </h2>
                    
                    <div className="mb-6 md:mb-8">
                      <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                        Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. 
                        Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
                      </p>
                    </div>

                    {/* Video Button */}
                    <button
                      onClick={handlePlayVideo}
                      className="group inline-flex items-center gap-3 bg-blue-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                      aria-label="Watch video"
                    >
                      {/* Play Button Icon */}
                      <span className="relative flex items-center justify-center">
                        <span className="absolute inset-0 rounded-full animate-ping-slow"></span>
                        <svg
                          className="w-5 h-5 md:w-6 md:h-6"
                          fill="currentColor"
                          viewBox="0 0 384 512"
                          aria-hidden="true"
                        >
                          <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
                        </svg>
                      </span>
                      <span className="font-medium text-sm md:text-base">
                        Watch video
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Video Thumbnail */}
              <div className="lg:w-1/2 relative">
                <div className="relative overflow-hidden h-64 md:h-72 lg:h-full min-h-[300px]">
                  <img
                    src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/about-8.jpg"
                    alt="Start your amazing adventure video preview"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t via-transparent to-transparent"></div>

                  {/* Play Button Overlay */}
                  <button
                    onClick={handlePlayVideo}
                    className="absolute inset-0 flex items-center justify-center group/play"
                    aria-label="Play video"
                  >
                    {/* Animated Play Button */}
                    <div className="relative">
                      {/* Outer Ring Animation */}
                      <div className="absolute inset-0 border-4 border-white/30 rounded-full animate-ping-slow"></div>
                      
                      {/* Middle Ring */}
                      <div className="absolute inset-0 border-4 border-white/20 rounded-full animate-ping-slow animation-delay-1000"></div>
                      
                      {/* Main Play Button */}
                      <div className="relative bg-blue-600 text-white rounded-full p-4 md:p-5 lg:p-6 transform transition-all duration-300 group-hover/play:scale-110 group-hover/play:bg-blue-700 group-hover/play:shadow-2xl">
                        <svg
                          className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 ml-1"
                          fill="currentColor"
                          viewBox="0 0 384 512"
                          aria-hidden="true"
                        >
                          <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  {/* Corner Decoration */}
                  <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full">
                    <span className="text-blue-600 font-medium text-sm md:text-base">HD Video</span>
                  </div>
                </div>

                {/* Decorative Bottom Element */}
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-linear-to-r from-blue-500 via-blue-400 to-blue-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {isVideoPlaying && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={handleCloseVideo}
        >
          <div 
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseVideo}
              className="absolute -top-10 right-0 text-white hover:text-blue-400 transition-colors z-10"
              aria-label="Close video"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 384 512">
                <path d="M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 256 376.6 84.5z" />
              </svg>
            </button>

            {/* Video Embed */}
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/wsq-r8lMMsk?autoplay=1&rel=0&modestbranding=1"
                title="Start your Amazing Adventure - Hotel Video"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                frameBorder="0"
              ></iframe>
            </div>

            {/* Video Info */}
            <div className="mt-4 text-white text-center">
              <h3 className="text-xl font-semibold mb-2">Start your Amazing Adventure!</h3>
              <p className="text-gray-300 text-sm">Experience luxury hospitality at its finest</p>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Team Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#ECFAFB]">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
              Our awesome Team
            </h2>
            <div className="text-gray-600 text-base md:text-lg leading-relaxed">
              <p>
                Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. 
                Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
              </p>
            </div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {teamMembers.map((member) => (
              <div 
                key={member.id}
                className="group bg-white rounded-xl md:rounded-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Member Photo */}
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 md:h-72 lg:h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  
                  {/* Decorative Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Member Details */}
                <div className="p-6 md:p-8 text-center">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">
                    {member.name}
                  </h3>
                  <div className="text-blue-600 font-medium text-base md:text-lg mb-4 md:mb-6">
                    {member.role}
                  </div>

                  {/* Social Media Links */}
                  <ul className="flex justify-center items-center space-x-3 md:space-x-4">
                    {member.social.map((socialItem) => (
                      <li key={`${member.id}-${socialItem.platform}`}>
                        <a
                          href={socialItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#ecfafb] text-gray-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                          title={socialItem.title}
                          aria-label={socialItem.title}
                        >
                          <SocialIcon platform={socialItem.platform} title={socialItem.title} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#ecfafb]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
            <Link to="/services" className="inline-block bg-blue-600 text-white px-6 py-3 border-5 border-white rounded-full hover:bg-blue-700 hover:text-white transition duration-300">
              Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
            {[
              { title: 'Gym', price: 'Free', image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/service-6-950x1473.jpg' },
              { title: 'Pool', price: '€10 / Per Instance / Per Guest', image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/service-2-950x1266.jpg' },
              { title: 'Lounge bar', price: 'Free', image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/service-1-950x1425.jpg' },
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-lg">
                    <p className="text-sm font-semibold text-gray-900">
                      <strong>Price:</strong> <span className="text-blue-600">{service.price}</span>
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">
                    Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…
                  </p>
                  <a href="#" className="inline-block border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200">
                    Read more
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials Section with Slider */}
      <section className="py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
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
                    transition: isTestimonialAnimating ? 'transform 0.5s ease' : 'none'
                  }}
                >
                  {/* Testimonial Slides */}
                  {testimonials.map((testimonial, index) => (
                    <div 
                      key={testimonial.id} 
                      className="w-full shrink-0 px-4"
                      data-swiper-slide-index={index}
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
                    disabled={isTestimonialAnimating}
                  >
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-sm md:text-base" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"></path>
                    </svg>
                  </button>
                  
                  <button 
                    onClick={nextTestimonial}
                    className="testimonial-button-next w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:translate-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Next testimonial"
                    disabled={isTestimonialAnimating}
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

export default About;