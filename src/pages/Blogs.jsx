import React from 'react';

const Blogs = () => {
  const blogPosts = [
    {
      id: 1181,
      title: "The Ultimate Guide to Traveling When You Have No Money",
      category: "Travel",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-2-1-950x608.jpg",
      author: "Hana Evans",
      date: "December 21, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…",
      link: "https://kinsley.bslthemes.com/2021/12/21/the-ultimate-guide-to-traveling-when-you-have-no-money-2/"
    },
    {
      id: 1182,
      title: "The Best Travel Insurance Companies for Seniors",
      category: "Travel",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-3-950x634.jpg",
      author: "Hana Evans",
      date: "December 21, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…",
      link: "https://kinsley.bslthemes.com/2021/12/21/the-best-travel-insurance-companies-for-seniors-2/"
    },
    {
      id: 1179,
      title: "18 Easy Steps for Planning Your Next Trip",
      category: "Places",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-1-950x713.jpg",
      author: "Hana Evans",
      date: "December 21, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…",
      link: "https://kinsley.bslthemes.com/2021/12/21/18-easy-steps-for-planning-your-next-trip-2/"
    },
    {
      id: 270,
      title: "The Best Travel Insurance Companies for Seniors",
      category: "Travel",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-3-950x634.jpg",
      author: "Hana Evans",
      date: "October 20, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…",
      link: "https://kinsley.bslthemes.com/2021/10/20/the-best-travel-insurance-companies-for-seniors/"
    },
    {
      id: 267,
      title: "The Ultimate Guide to Traveling When You Have No Money",
      category: "Places",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-2-1-950x608.jpg",
      author: "Hana Evans",
      date: "October 20, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…",
      link: "https://kinsley.bslthemes.com/2021/10/20/the-ultimate-guide-to-traveling-when-you-have-no-money/"
    },
    {
      id: 259,
      title: "18 Easy Steps for Planning Your Next Trip",
      category: "Places",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-1-950x713.jpg",
      author: "Hana Evans",
      date: "October 20, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…",
      link: "https://kinsley.bslthemes.com/2021/10/20/18-easy-steps-for-planning-your-next-trip/"
    }
  ];

  const popularPosts = [
    {
      id: 259,
      title: "18 Easy Steps for Planning Your Next Trip",
      category: "Places",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-1-950x713.jpg",
      author: "Hana Evans",
      date: "October 20, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo, earum et minus iste amet molestias…",
      link: "https://kinsley.bslthemes.com/2021/10/20/18-easy-steps-for-planning-your-next-trip/"
    },
    {
      id: 270,
      title: "The Best Travel Insurance Companies for Seniors",
      category: "Travel",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-3-950x634.jpg",
      author: "Hana Evans",
      date: "October 20, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo, earum et minus iste amet molestias…",
      link: "https://kinsley.bslthemes.com/2021/10/20/the-best-travel-insurance-companies-for-seniors/"
    },
    {
      id: 267,
      title: "The Ultimate Guide to Traveling When You Have No Money",
      category: "Places",
      image: "https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-2-1-950x608.jpg",
      author: "Hana Evans",
      date: "October 20, 2021",
      excerpt: "Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo, earum et minus iste amet molestias…",
      link: "https://kinsley.bslthemes.com/2021/10/20/the-ultimate-guide-to-traveling-when-you-have-no-money/"
    }
  ];

  return (
    <div className="min-h-screen bg-[#ecfafb]">
      {/* Hero Section */}
      <section className="relative pt-40 bg-gradient-to-blue from-gray-50 to-white overflow-hidden">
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
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Our Blog
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
            <div className="breadcrumb flex justify-center space-x-2 bg-yellow-500 text-gray-300 hover:text-white m-auto w-fit px-6 py-2 rounded-full border-6 border-white">
              <span>Home</span>
              <span>/</span>
              <span className="text-white">Blog</span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid Section */}
      <section className="py-20 relative overflow-hidden">
        <img 
          className="absolute right-0 top-1/4 w-32 opacity-20" 
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm" 
        />
        
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md border-5 border-white  overflow-hidden hover:shadow-lg transition duration-300">
                <div className="relative">
                  <img 
                    className="w-full h-48 object-cover rounded-t-lg rounded-b-lg"
                    src={post.image}
                    alt={post.title}
                  />
                  <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <img 
                        className="w-6 h-6 rounded-full"
                        src="https://secure.gravatar.com/avatar/d281ad2e46d9968a9aac2ad2d87f0de5d48ae39a4ac3d6b27e7b5b5bfad96acb?s=96&d=mm&r=g"
                        alt={post.author}
                      />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>📅</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <a href={post.link} className="block">
                    <h4 className="text-xl font-bold text-gray-800 mb-4 hover:text-blue-500 transition duration-300">
                      {post.title}
                    </h4>
                  </a>
                  <p className="text-gray-600 mb-4">
                    {post.excerpt}
                  </p>
                  <a href={post.link} className="text-blue-500 hover:text-blue-600 font-semibold">
                    Read more →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Publications Section */}
      <section className="py-20 bg-[#ecfafb] relative overflow-hidden">
        <img 
          className="absolute left-0 top-1/4 w-32 opacity-20" 
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm" 
        />
        
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Popular Publications
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, necessitatibus asperiores, illo odio.
            </p>
            <button className="bg-blue-500 text-white px-8 py-3 rounded-full hover:bg-blue-600 border-10 border-white transition duration-300">
              All publications
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                <div className="relative">
                  <img 
                    className="w-full h-48 object-cover"
                    src={post.image}
                    alt={post.title}
                  />
                  <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <img 
                        className="w-6 h-6 rounded-full"
                        src="https://secure.gravatar.com/avatar/d281ad2e46d9968a9aac2ad2d87f0de5d48ae39a4ac3d6b27e7b5b5bfad96acb?s=96&d=mm&r=g"
                        alt={post.author}
                      />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>📅</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <a href={post.link} className="block">
                    <h4 className="text-xl font-bold text-gray-800 mb-4 hover:text-blue-500 transition duration-300">
                      {post.title}
                    </h4>
                  </a>
                  <p className="text-gray-600 mb-4">
                    {post.excerpt}
                  </p>
                  <a href={post.link} className="text-blue-500 hover:text-blue-600 font-semibold">
                    Read more →
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Navigation (Static for now) */}
          <div className="flex justify-center items-center mt-12 space-x-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <span className="font-semibold">1</span>
              <span>/</span>
              <span>1</span>
            </div>
            <div className="flex space-x-2">
              <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg text-gray-400 cursor-not-allowed">
                ←
              </button>
              <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg text-gray-400 cursor-not-allowed">
                →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blogs;