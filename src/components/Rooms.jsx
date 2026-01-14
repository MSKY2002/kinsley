// components/Rooms.js
import React from 'react';

const Rooms = () => {
  const rooms = [
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/08/room-1.jpg',
      title: 'Deluxe Room',
      description: 'Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione...',
      price: '49',
      size: '95ft²',
      adults: 4,
      amenities: ['4 private pools', 'Air-conditioned', 'Airport transfer', 'All inclusive']
    },
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-2.jpg',
      title: 'Standard Room',
      description: 'Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione...',
      price: '29',
      size: '50ft²',
      adults: 2,
      children: 2,
      amenities: ['4 private pools', 'Air-conditioned', 'Airport transfer', 'All inclusive']
    },
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-3.jpg',
      title: 'Double Room',
      description: 'Image for cattle earth. May one Which life divide sea. Optio veniam quibusdam fugit aspernatur ratione...',
      price: '39',
      size: '35ft²',
      adults: 2,
      amenities: ['4 private pools', 'Air-conditioned', 'Airport transfer', 'All inclusive']
    }
  ];

  return (
    <section className="py-20 bg-[#ecfafb]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Our Best Rooms
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
            sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
            necessitatibus asperiores, illo odio.
          </p>
          <button className="bg-blue-700 text-white px-8 py-3 border-5 border-white rounded-full hover:bg-blue-800 transition-colors">
            All rooms
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div key={index} className="bg-white rounded-lg border-5 border-white shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={room.image} 
                  alt={room.title}
                  className="w-full h-64 object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {room.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {room.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Details</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Adults:</span>
                      <span>{room.adults}</span>
                    </div>
                    {room.children && (
                      <div className="flex justify-between">
                        <span>Children:</span>
                        <span>{room.children}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Size:</span>
                      <span>{room.size}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-sm text-gray-600">Prices start at:</span>
                    <div className="text-2xl font-bold text-blue-600">€{room.price}</div>
                    <span className="text-sm text-gray-500">per night</span>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;