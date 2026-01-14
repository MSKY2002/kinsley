// components/Numbers.js
import React from 'react';

const Numbers = () => {
  const stats = [
    { number: '4', label: 'Hotels' },
    { number: '127', label: 'Rooms' },
    { number: '6', label: 'Beaches' },
    { number: '4586', label: 'Guests' }
  ];

  return (
    <section className="py-20 bg-[#ecfafb]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center border-10 border-white">
              <div className="text-4xl md:text-5xl font-bold text-gray-600 mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-gray-700">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Numbers;