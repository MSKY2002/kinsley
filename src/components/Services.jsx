// components/Services.js
import React from 'react';

const Services = () => {
  const services = [
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/service-6-950x1473.jpg',
      title: 'Gym',
      price: 'Free',
      description: 'Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…'
    },
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/service-2-950x1266.jpg',
      title: 'Pool',
      price: '€10 / Per Instance / Per Guest',
      description: 'Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…'
    },
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/service-1-950x1425.jpg',
      title: 'Lounge bar',
      price: 'Free',
      description: 'Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…'
    }
  ];

  return (
    <section className="py-20 bg-[#ecfafb]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Around The Hotel
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
            sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
            necessitatibus asperiores, illo odio.
          </p>
          <button className="bg-blue-700 text-white px-8 py-3 border-5 border-white rounded-full hover:bg-blue-800 transition-colors">
            Services
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                  Price: {service.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {service.description}
                </p>

                <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  Read more →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;