// components/Blog.js
import React from 'react';

const Blog = () => {
  const blogPosts = [
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-2-1-950x608.jpg',
      category: 'Travel',
      title: 'The Ultimate Guide to Traveling When You Have No Money',
      author: 'Hana Evans',
      date: 'December 21, 2021',
      excerpt: 'Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…'
    },
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-3-950x634.jpg',
      category: 'Travel',
      title: 'The Best Travel Insurance Companies for Seniors',
      author: 'Hana Evans',
      date: 'December 21, 2021',
      excerpt: 'Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…'
    },
    {
      image: 'https://kinsley.bslthemes.com/wp-content/uploads/2021/10/blog-1-950x713.jpg',
      category: 'Places',
      title: '18 Easy Steps for Planning Your Next Trip',
      author: 'Hana Evans',
      date: 'December 21, 2021',
      excerpt: 'Image for cattle earth. May one Which life divide sea. Commodi soluta minima nemo,…'
    }
  ];

  return (
    <section className="py-20 bg-[#ecfafb]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Our Newsletter
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
            sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
            necessitatibus asperiores, illo odio.
          </p>
          <button className="bg-blue-700 text-white px-8 py-3 rounded-full border-5 border-white hover:bg-blue-800 transition-colors">
            All Publications
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <div className="flex items-center mr-4">
                    <span className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs mr-2">
                      {post.author.charAt(0)}
                    </span>
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {post.date}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-3 hover:text-blue-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors text-sm">
                  Read more →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;