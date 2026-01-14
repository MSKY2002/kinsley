import React from 'react';

const Features = () => {
  const features = [
    {
      icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-1.png',
      title: 'Airport transfer'
    },
    {
      icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-2.png',
      title: 'All inclusive'
    },
    {
      icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-3.png',
      title: 'Air-conditioned'
    },
    {
      icon: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-4.png',
      title: 'Under protection'
    }
  ];

  return (
    <section id="features" className="knsl-p-0-100 bg-white mt-20 relative">
      <div className="container mx-auto px-4">
        <div className="bg-[#f2ffff] rounded-2xl shadow-lg p-8 md:p-12 border-8 border-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 ">
            {features.map((feature, index) => (
              <div key={index} className="text-center border-5 border-white">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-6 object-contain"
                />
                <h5 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h5>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;