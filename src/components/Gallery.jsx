// components/Gallery.js
import React from 'react';

const Gallery = () => {
  const galleryImages = [
    {
      src: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/09/about-1.jpg',
      title: 'View from the sea'
    },
    {
      src: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/09/about-2.jpg',
      title: 'East terrace'
    },
    {
      src: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/09/about-3.jpg',
      title: 'West terrace'
    },
    {
      src: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/09/about-4.jpg',
      title: 'View from the beach'
    }
  ];

  return (
    <section className="py-20 bg-[#ecfafb]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Kinsley is Waiting for You!
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
            sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
            necessitatibus asperiores, illo odio.
          </p>
          <button className="bg-blue-700 text-white px-8 py-3 rounded-full border-6 border-white hover:bg-blue-800 transition-colors ">
            More our places
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg border-5 border-white">
              <img 
                src={image.src} 
                alt={image.title}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 text-white">
                  <h3 className="font-semibold">{image.title}</h3>
                </div>
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="bg-white p-2 rounded-full shadow-lg">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;