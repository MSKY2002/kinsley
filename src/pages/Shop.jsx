import React, { useState } from 'react';

const Shop = () => {
  const [sortOption, setSortOption] = useState('menu_order');

  const products = [
    {
      id: 2498,
      name: "Classic Room",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-8-600x600.jpg",
      price: { min: 69, max: 345 },
      link: "https://kinsley.bslthemes.com/product/classic-room/",
      inStock: true,
      featured: true
    },
    {
      id: 2444,
      name: "Deluxe Room",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/08/room-1-600x600.jpg",
      price: { min: 49, max: 499 },
      link: "https://kinsley.bslthemes.com/product/deluxe-room/",
      inStock: true,
      featured: true
    },
    {
      id: 2465,
      name: "Double Room",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-3-600x600.jpg",
      price: { min: 39, max: 320 },
      link: "https://kinsley.bslthemes.com/product/double-room/",
      inStock: true,
      featured: true
    },
    {
      id: 2486,
      name: "Economy Room",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-4-600x600.jpg",
      price: { min: 29, max: 320 },
      link: "https://kinsley.bslthemes.com/product/economy-room/",
      inStock: true,
      featured: true
    },
    {
      id: 2402,
      name: "Standart Room",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/12/room-2-600x600.jpg",
      price: { min: 69, max: 345 },
      link: "https://kinsley.bslthemes.com/product/v-neck-t-shirt/",
      inStock: false,
      featured: true
    }
  ];

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#ECFAFB]">
      {/* Banner Section */}
      <section className="relative pt-30 pb-10  from-gray-50 to-white overflow-hidden">
        {/* Left Decoration */}
        <img 
          className="absolute left-0 top-1/4 w-24 md:w-32 opacity-20" 
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm" 
        />
        
        {/* Right Decoration */}
        <img 
          className="absolute right-0 top-1/4 w-24 md:w-32 opacity-20" 
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm" 
        />
        
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="w-full lg:w-10/12 xl:w-8/12">
              <div className="text-center">
                {/* Title */}
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
                  Online Store
                </div>
                
                {/* Description */}
                <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                  Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum <br className="hidden md:block" /> 
                  accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
                  <br className="hidden md:block" /><br className="hidden md:block" />
                </p>
                
                {/* Breadcrumbs */}
                <ul className="flex justify-center items-center space-x-2  bg-yellow-500 px-4 py-2 rounded-3xl border-6 border-white w-fit mx-auto">
                  <li>
                    <a 
                      href="#" 
                      className="hover:text-white transition duration-300 text-gray-300"
                    >
                      Home
                    </a>
                  </li>
                  <li className="text-white">/</li>
                  <li className="text-white">Shop</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Products Section */}
      <section className="py-20 bg-[#f2ffff]" id="card-shop-page">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-6xl md:text-6xl font-bold text-gray-800 mb-6">Shop</h1>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <p className="text-gray-600" role="alert">
                Showing all {products.length} results
              </p>
              
              <form className="woocommerce-ordering">
                <select 
                  name="orderby" 
                  className="orderby border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  aria-label="Shop order"
                  value={sortOption}
                  onChange={handleSortChange}
                >
                  <option value="menu_order">Default sorting</option>
                  <option value="popularity">Sort by popularity</option>
                  <option value="rating">Sort by average rating</option>
                  <option value="date">Sort by latest</option>
                  <option value="price">Sort by price: low to high</option>
                  <option value="price-desc">Sort by price: high to low</option>
                </select>
              </form>
            </div>
          </div>

          {/* Products Grid */}
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <li key={product.id} className={`product bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 ${index === 0 || index === 3 ? 'md:first:col-span-1' : ''}`}>
                <div className="relative">
                  <img 
                    className="w-full h-64 object-cover"
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                  {!product.inStock && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                      Out of Stock
                    </div>
                  )}
                  {product.featured && product.inStock && (
                    <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                      Featured
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <a href={product.link} className="block group">
                    <h2 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-500 transition duration-300">
                      {product.name}
                    </h2>
                  </a>
                  
                  <div className="price text-lg font-semibold text-gray-700 mb-4">
                    <span aria-hidden="true">
                      €{product.price.min} – €{product.price.max}
                    </span>
                    <span className="sr-only">
                      Price range: €{product.price.min} through €{product.price.max}
                    </span>
                  </div>
                  
                  <a 
                    href={product.link}
                    className={`inline-block w-full text-center px-6 py-3 rounded-lg font-semibold transition duration-300 ${
                      product.inStock 
                        ? 'bg-blue-500 text-white hover:bg-blue-600' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    aria-describedby={`product-description-${product.id}`}
                    aria-label={`Select options for "${product.name}"`}
                    rel="nofollow"
                  >
                    {product.inStock ? 'Select options' : 'Out of Stock'}
                  </a>
                  
                  <span id={`product-description-${product.id}`} className="sr-only">
                    This product has multiple variants. The options may be chosen on the product page
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Shop;