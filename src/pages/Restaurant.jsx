import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import { FaSearchPlus, FaArrowLeft, FaArrowRight, FaStar } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const Restaurant = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [testimonialSlide, setTestimonialSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const galleryImages = [
    {
      id: 1,
      src: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/res-1.jpg",
      title: "View from the sea",
      alt: "View from the sea"
    },
    {
      id: 2,
      src: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/res-2.jpg",
      title: "East terrace",
      alt: "East terrace"
    },
    {
      id: 3,
      src: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/res-3.jpg",
      title: "West terrace",
      alt: "West terrace"
    },
    {
      id: 4,
      src: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/res-4.jpg",
      title: "View from the beach",
      alt: "View from the beach"
    },
    {
      id: 5,
      src: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/res-5.jpg",
      title: "East terrace",
      alt: "East terrace"
    },
    {
      id: 6,
      src: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/res-6.jpg",
      title: "West terrace",
      alt: "West terrace"
    }
  ];

  // Team Members Data
  const teamMembers = [
    {
      id: 1,
      name: "Oscar Newman",
      role: "Chef",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/rteam-1.jpg",
      alt: "Oscar Newman"
    },
    {
      id: 2,
      name: "Paul Trueman",
      role: "Chef",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/rteam-2.jpg",
      alt: "Paul Trueman"
    },
    {
      id: 3,
      name: "Ed Freeman",
      role: "Chef",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/rteam-3.jpg",
      alt: "Ed Freeman"
    }
  ];

  // Testimonials Data
  const testimonials = [
    {
      id: 1,
      name: "Oscar Newman",
      country: "From Poland",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-1-140x140.jpg",
      rating: 5,
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    },
    {
      id: 2,
      name: "Emma Trueman",
      country: "From Poland",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-2-140x140.jpg",
      rating: 5,
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    },
    {
      id: 3,
      name: "Viktoria Freeman",
      country: "From Ukraine",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-3-scaled-1-140x140.jpg",
      rating: 5,
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    },
    {
      id: 4,
      name: "Paul Oldman",
      country: "From Spain",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/faces-4-140x140.jpg",
      rating: 5,
      text: "Dequi folores dolor sit amet, consectetur adipisicing elit. Nesciunt illo, delectus totam! Delectus illo magnam voluptatem a tempora id vitae dolor, quis natus iusto molestiae ab nam error vero possimus ullam facilis porro veritatis?"
    }
  ];

  const socialLinks = [
    { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { name: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { name: "Twitter", href: "https://twitter.com/", icon: "twitter" },
    { name: "Youtube", href: "https://youtube.com/", icon: "youtube" }
  ];

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.activeIndex);
  };

  const handleTestimonialSlideChange = (swiper) => {
    setTestimonialSlide(swiper.activeIndex);
  };

  const openLightbox = (image) => {
    console.log('Open lightbox for:', image.title);
  };

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
  };

  const nextTestimonial = () => {
    setTestimonialSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setTestimonialSlide(index);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar key={i} className={`text-yellow-400 ${i < rating ? 'opacity-100' : 'opacity-50'}`} />
    ));
  };

  return (
    <div className="min-h-screen bg-[#ecfafb]">
      {/* Hero Section */}
      <section className="relative pt-40 pb-10 bg-gradient-to-blue from-gray-50 to-white overflow-hidden">
        <img
          className="absolute left-0 top-1/4 w-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />
        <img
          className="absolute right-0 top-1/4 w-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />

        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-lg-12">
              <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-5xl font-bold text-gray-800 mb-6">
                  Welcome to our Restaurant
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
                </p>
                <div className="breadcrumb justify-center space-x-2 text-gray-200 bg-yellow-500 border-6 border-white px-6 py-3 rounded-full inline-block">
                  <span>Home</span>
                  <span>/</span>
                  <span className="text-white">Restaurant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-5">
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="flex flex-col lg:flex-row border-10 border-white rounded-lg overflow-hidden">
              <div className="lg:w-1/2">
                <img
                  className="w-full h-100 rounded-l-md object-cover"
                  src="https://kinsley.bslthemes.com/wp-content/uploads/2021/10/service-3.jpg"
                  alt="Restaurant interior"
                />
              </div>
              <div className="lg:w-1/2 p-8 lg:p-12 flex items-center">
                <div>
                  <h2 className="text-5xl font-bold text-gray-800 mb-6">
                    We invite you to visit our restaurant
                  </h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
                  </p>
                  <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition duration-300">
                    Reservation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 bg-[#ecfafb] relative overflow-hidden">
        <img
          className="absolute left-0 top-1/4 w-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />
        <img
          className="absolute right-0 top-1/4 w-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />

        <div className="container mx-auto px-4 ">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Our luxurious menu
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition duration-300 border-6 border-white">
              Full menu
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Menu Item 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 border-10 border-white">
              <div className="relative">
                <img
                  className="w-full h-48 object-cover rounded-t-lg rounded-b-lg"
                  src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/menu-3-950x634.jpg"
                  alt="Boiled crayfish"
                />
                <div className="absolute top-4 right-4 bg-yellow-600 text-white px-3 py-1 rounded text-sm">
                  Popular
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Boiled crayfish</h3>
                <p className="text-gray-600 mb-4">Libero, non, aut, dignissimos, optio hic.</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-500">$23.0</span>
                </div>
              </div>
            </div>

            {/* Menu Item 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 border-10 border-white">
              <div className="relative">
                <img
                  className="w-full h-48 object-cover rounded-t-lg rounded-b-lg"
                  src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/menu-6-950x634.jpg"
                  alt="Boiled crayfish"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Boiled crayfish</h3>
                <p className="text-gray-600 mb-4">Libero, non, aut, dignissimos, optio hic.</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-500">$75.0</span>
                </div>
              </div>
            </div>

            {/* Menu Item 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 border-10 border-white">
              <div className="relative">
                <img
                  className="w-full h-48 object-cover rounded-t-lg rounded-b-lg"
                  src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/menu-3-950x634.jpg"
                  alt="Boiled crayfish"
                />
                <div className="absolute top-4 right-4 bg-yellow-600 text-white px-3 py-1 rounded text-sm">
                  Popular
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Boiled crayfish</h3>
                <p className="text-gray-600 mb-4">Libero, non, aut, dignissimos, optio hic.</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-500">$29.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section (Enhanced with Swiper) */}
      <section className="py-16 md:py-20 lg:py-24 relative overflow-hidden">
        <img
          className="absolute -left-4 top-1/4 w-24 md:w-32 lg:w-40 opacity-20 -translate-x-1/2"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm decoration"
          loading="lazy"
        />

        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
              Restaurant Photo Gallery
            </h2>

            <div className="max-w-2xl mx-auto mb-6 md:mb-8">
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem.
                Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
              </p>
            </div>

            <a
              href="/gallery"
              className="inline-block px-6 md:px-8 py-3 md:py-4 bg-blue-600 text-white font-medium rounded-full 
                         hover:bg-blue-700hover:shadow-lg text-sm md:text-base border-4 border-white"
            >
              Our Interior
            </a>
          </div>

          {/* Gallery Slider */}
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
              spaceBetween={20}
              slidesPerView={1}
              centeredSlides={true}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              pagination={{
                type: 'fraction',
                el: '.swiper-pagination-fraction',
              }}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              effect="coverflow"
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 2.5,
                slideShadows: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1.2,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 1.5,
                  spaceBetween: 24,
                },
                1024: {
                  slidesPerView: 2,
                  spaceBetween: 28,
                  effect: 'slide',
                },
                1280: {
                  slidesPerView: 2.5,
                  spaceBetween: 32,
                }
              }}
              onSlideChange={handleSlideChange}
              className="pb-12"
            >
              {galleryImages.map((image) => (
                <SwiperSlide key={image.id}>
                  <div className="relative group overflow-hidden rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
                    <div className="relative aspect-4/3 overflow-hidden">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div className="absolute bottom-4 left-4 bg-blue-700 text-white px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {image.title}
                      </div>

                      <button
                        onClick={() => openLightbox(image)}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                                 bg-white/90 p-3 md:p-4 rounded-full opacity-0 group-hover:opacity-100 
                                 transition-all duration-300 hover:bg-white hover:scale-110"
                        aria-label={`Zoom in on ${image.title}`}
                      >
                        <FaSearchPlus className="text-blue-600 text-lg md:text-xl" />
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation & Pagination */}
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-between mt-8 md:mt-12 gap-4">
              {/* Pagination */}
              <div className="swiper-pagination-fraction text-gray-800 font-medium text-lg">
                <span className="text-black">{activeIndex + 1}</span> / {galleryImages.length}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center gap-4 md:gap-6">
                <button
                  className="swiper-button-prev-custom w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 text-white 
                           flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 
                           shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous slide"
                >
                  <FaArrowLeft className="text-sm md:text-base" />
                </button>

                <button
                  className="swiper-button-next-custom w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 text-white 
                           flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 
                           shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next slide"
                >
                  <FaArrowRight className="text-sm md:text-base" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 bg-[#ecfafb] relative overflow-hidden ">
        <img
          className="absolute right-0 top-1/4 w-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center border-10 border-white p-6 rounded-lg">
            <div className='border-10 border-white rounded-lg'>
              <div className="text-4xl font-bold text-blue-500 mb-2">400+</div>
              <div className="text-gray-600">Guests daily</div>
            </div>
            <div className='border-10 border-white rounded-lg'>
              <div className="text-4xl font-bold text-blue-500 mb-2">14</div>
              <div className="text-gray-600">Professional chefs</div>
            </div>
            <div className='border-10 border-white rounded-lg'>
              <div className="text-4xl font-bold text-blue-500 mb-2">600+</div>
              <div className="text-gray-600">Orders daily</div>
            </div>
            <div className='border-10 border-white rounded-lg'>
              <div className="text-4xl font-bold text-blue-500 mb-2">4</div>
              <div className="text-gray-600">Сomfortable halls</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Team Section */}
      <section className="py-16 md:py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center mb-12 md:mb-16 lg:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
              <span className="relative inline-block">
                They are Ready to treat You!
              </span>
            </h2>

            <div className="max-w-2xl mx-auto mb-6 md:mb-8">
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem.
                Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
              </p>
            </div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group bg-white rounded-xl md:rounded-2xl transition-all duration-500"
              >
                {/* Team Member Photo */}
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.alt}
                    className="w-full h-64 md:h-72 lg:h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />

                  {/* Decorative Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Team Member Details */}
                <div className="p-6 md:p-8 text-center">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">
                    {member.name}
                  </h3>
                  <div className="text-blue-600 font-medium text-base md:text-lg mb-4 md:mb-6">
                    {member.role}
                  </div>

                  {/* Social Media Links */}
                  <ul className="flex justify-center items-center space-x-3 md:space-x-4">
                    {socialLinks.map((social) => (
                      <li key={social.name}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110 group/social"
                          title={social.name}
                          aria-label={social.name}
                        >
                          <span className="sr-only">{social.name}</span>
                          {/* SVG Icons */}
                          {social.icon === "facebook" && (
                            <svg
                              className="w-4 h-4 md:w-5 md:h-5"
                              fill="currentColor"
                              viewBox="0 0 320 512"
                              aria-hidden="true"
                            >
                              <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
                            </svg>
                          )}
                          {social.icon === "instagram" && (
                            <svg
                              className="w-4 h-4 md:w-5 md:h-5"
                              fill="currentColor"
                              viewBox="0 0 448 512"
                              aria-hidden="true"
                            >
                              <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                            </svg>
                          )}
                          {social.icon === "twitter" && (
                            <svg
                              className="w-4 h-4 md:w-5 md:h-5"
                              fill="currentColor"
                              viewBox="0 0 512 512"
                              aria-hidden="true"
                            >
                              <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z" />
                            </svg>
                          )}
                          {social.icon === "youtube" && (
                            <svg
                              className="w-4 h-4 md:w-5 md:h-5"
                              fill="currentColor"
                              viewBox="0 0 576 512"
                              aria-hidden="true"
                            >
                              <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                            </svg>
                          )}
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

      {/* Enhanced Video Section */}
      <section className=" bg-[#ECFAFB]">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="bg-white rounded-xl md:rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl">
            <div className="flex flex-col lg:flex-row">
              {/* Text Content */}
              <div className="lg:w-1/2 p-6 md:p-8 lg:p-12 flex items-center">
                <div className="w-full">
                  <div className="mb-4 md:mb-6">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-3 md:mb-4">
                      <span className="block">
                        We are not just delicious.
                      </span>
                      <span className="block text-blue-600">
                        We are perfect!
                      </span>
                    </h2>

                    {/* Decorative Line */}
                    <div className="w-16 h-1 bg-blue-600 rounded-full mb-4 md:mb-6"></div>
                  </div>

                  <div className="mb-6 md:mb-8">
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem.
                      Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
                    </p>
                  </div>

                  {/* Video Button */}
                  <button
                    onClick={handlePlayVideo}
                    className="group inline-flex items-center justify-center gap-3 bg-blue-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border-4 border-white"
                    aria-label="Watch our video"
                  >
                    {/* Play Button Icon */}
                    <span className="relative flex items-center justify-center">
                      <span className="absolute inset-0 bg-white/30 rounded-full animate-ping-slow"></span>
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

              {/* Video Thumbnail */}
              <div className="lg:w-1/2 relative border-10 border-white">
                <div className="relative overflow-hidden h-64 md:h-72 lg:h-full min-h-[300px]">
                  <img
                    src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/menu-1.jpg"
                    alt="Restaurant video preview"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent"></div>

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
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-4 right-4 md:top-6 md:right-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600/10 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 md:w-6 md:h-6 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 576 512"
                      aria-hidden="true"
                    >
                      <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Optional: Modal for Video Player */}
        {isVideoPlaying && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl">
              <button
                onClick={() => setIsVideoPlaying(false)}
                className="absolute -top-10 right-0 text-white hover:text-blue-400 transition-colors"
                aria-label="Close video"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 384 512">
                  <path d="M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 256 376.6 84.5z" />
                </svg>
              </button>

              {/* Video Embed */}
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/wsq-r8lMMsk?autoplay=1"
                  title="Restaurant Video"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Enhanced Testimonials Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#ECFAFB] relative overflow-hidden">
        <img
          className="absolute left-0 top-1/4 w-32 opacity-20 hidden lg:block"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />

        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          {/* Section Header */}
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

          {/* Testimonials Slider */}
          <div className="relative">
            <div className="max-w-4xl mx-auto">
              {/* Testimonials Swiper */}
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                centeredSlides={true}
                loop={true}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                pagination={{
                  clickable: true,
                  el: '.testimonial-pagination',
                }}
                navigation={{
                  nextEl: '.testimonial-button-next',
                  prevEl: '.testimonial-button-prev',
                }}
                onSlideChange={handleTestimonialSlideChange}
                className="pb-12"
              >
                {testimonials.map((testimonial) => (
                  <SwiperSlide key={testimonial.id}>
                    <div className="bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 p-6 md:p-8 lg:p-10">
                      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                        {/* Avatar */}
                        <div className="shrink-0">
                          <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-4 border-white shadow-lg">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center md:text-left">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                            {testimonial.name}
                          </h3>
                          <div className="text-gray-600 font-medium mb-4 md:mb-6">
                            {testimonial.country}
                          </div>

                          {/* Stars */}
                          <div className="flex justify-center md:justify-start gap-1 mb-4 md:mb-6">
                            {renderStars(testimonial.rating)}
                          </div>

                          {/* Testimonial Text */}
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
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Custom Navigation & Pagination */}
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-between mt-8 md:mt-12 gap-4">
                {/* Pagination Dots */}
                <div className="testimonial-pagination flex justify-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToTestimonial(index)}
                      className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                        index === testimonialSlide ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center gap-4 md:gap-6">
                  <button
                    onClick={prevTestimonial}
                    className="testimonial-button-prev w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 text-white 
                             flex items-center justify-center hover:bg-blue-700 transition-all duration-300 
                             shadow-md hover:shadow-lg transform hover:-translate-x-1"
                    aria-label="Previous testimonial"
                  >
                    <FaArrowLeft className="text-sm md:text-base" />
                  </button>

                  <button
                    onClick={nextTestimonial}
                    className="testimonial-button-next w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 text-white 
                             flex items-center justify-center hover:bg-blue-700 transition-all duration-300 
                             shadow-md hover:shadow-lg transform hover:translate-x-1"
                    aria-label="Next testimonial"
                  >
                    <FaArrowRight className="text-sm md:text-base" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#ECFAFB] relative overflow-hidden">
        <img
          className="absolute right-0 top-1/4 w-32 opacity-20 hidden lg:block"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />

        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-12 md:mb-16 lg:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
              Our Newsletter
            </h2>
            <div className="max-w-2xl mx-auto mb-6 md:mb-8">
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. 
                Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
              </p>
            </div>
            <button className="bg-blue-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-blue-700 
                            transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border-4 border-white">
              All Publications
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "The Ultimate Guide to Traveling When You Have No Money",
                category: "Travel",
                img: "blog-2-1-950x608.jpg",
                author: "Hana Evans",
                date: "December 21, 2021"
              },
              {
                title: "The Best Travel Insurance Companies for Seniors",
                category: "Travel",
                img: "blog-3-950x634.jpg",
                author: "Hana Evans",
                date: "December 21, 2021"
              },
              {
                title: "18 Easy Steps for Planning Your Next Trip",
                category: "Places",
                img: "blog-1-950x713.jpg",
                author: "Hana Evans",
                date: "December 21, 2021"
              }
            ].map((post, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl md:rounded-2xl overflow-hidden group"
              >
                <div className="relative overflow-hidden border-10 border-white">
                  <img
                    className="w-full h-48 md:h-56 lg:h-64 object-cover rounded-t-lg rounded-b-lg transform group-hover:scale-110 transition-transform duration-700"
                    src={`https://kinsley.bslthemes.com/wp-content/uploads/2021/10/${post.img}`}
                    alt={post.title}
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">👤</span>
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">📅</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 hover:text-blue-600 transition-colors duration-300">
                    {post.title}
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,...
                  </p>
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors duration-300"
                  >
                    Read More
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Restaurant;