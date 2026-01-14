// components/About.js
import React from 'react';

const Elementor  = () => {
  return (
    <section className="py-20 px-6 bg-[#f2ffff]">
      <div className="container mx-auto rounded-2xl bg-white border-8 border-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
          
          {/* First Row */}
          <div className="order-1">
            <img 
              src="https://kinsley.bslthemes.com/wp-content/uploads/2021/09/about-t1.jpg" 
              alt="About Kinsley"
              className="w-full h-96 object-cover rounded-l shadow-lg"
            />
          </div>
          
          <div className="order-2 p-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              We have 17+ years of Experience
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
              sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
              necessitatibus asperiores, illo odio.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-3xl hover:bg-blue-700 transition-colors">
              More about us
            </button>
          </div>

          {/* Second Row - Reverse on desktop */}
          <div className="order-4 lg:order-3 p-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Start your Amazing Adventure!
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
              sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
              necessitatibus asperiores, illo odio.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-3xl hover:bg-blue-700 transition-colors">
              Choose a room
            </button>
          </div>
          
          <div className="order-3 lg:order-4">
            <img 
              src="https://kinsley.bslthemes.com/wp-content/uploads/2021/09/about-t2.jpg" 
              alt="Adventure"
              className="w-full h-96 object-cover rounded-r shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Elementor;