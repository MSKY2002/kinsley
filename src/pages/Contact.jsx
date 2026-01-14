import React from 'react';

const ContactPage = () => {
  return (
    <div>
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-[#ECFAFB]">
        {/* Decorative Images */}
        <img 
          className="absolute left-[-300px] top-1/4 hidden lg:block" 
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm" 
        />
        <img 
          className="absolute right-[-300px] top-1/5 hidden lg:block" 
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg" 
          alt="palm" 
        />
        
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="w-full">
              <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl lg:text-6xl font-bold mb-5">
                  <span>Get in Touch</span>
                </h1>
                <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
                  <span>
                    Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
                    sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
                    necessitatibus asperiores, illo odio.
                  </span>
                </p>
                <ul className="flex justify-center items-center space-x-2 text-sm lg:text-base bg-yellow-500 px-6 py-3 rounded-3xl border-6 border-white w-fit mx-auto">
                  <li>
                    <a 
                      href="https://kinsley.bslthemes.com" 
                      className="text-gray-300 hover:text-white transition-colors"
                      title="Kinsley - Hotel & Resort WordPress Theme"
                    >
                      Home
                    </a>
                  </li>
                  <li className="text-gray-50">/</li>
                  <li className="text-white font-medium">
                    <a>Contact</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className=" border-10 border-white">
        <div id="trigger-1"></div>
        <div className="container mx-auto px-4">
          <div className="bg-[#f1fefe] rounded-2xl p-8 lg:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {/* Address */}
              <div className="text-center border-10 border-white">
                <div className="icon-box">
                  <img 
                    className="mx-auto mb-4 h-10 w-10" 
                    src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-9.png" 
                    alt="icon" 
                  />
                  <h5 className="text-xl font-bold mb-3">
                    <span>Welcome</span>
                  </h5>
                  <p className="text-gray-600">
                    <span>Santo Domingo 9479 Magarto st.</span>
                  </p>
                </div>
              </div>
              
              {/* Phone */}
              <div className="text-center border-10 border-white">
                <div className="icon-box">
                  <img 
                    className="mx-auto mb-4 h-10 w-10" 
                    src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-10.png" 
                    alt="icon" 
                  />
                  <h5 className="text-xl font-bold mb-3">
                    <span>Call</span>
                  </h5>
                  <p className="text-gray-600">
                    <span>+93 (736) 6X8 84 84</span>
                  </p>
                </div>
              </div>
              
              {/* Email */}
              <div className="text-center border-10 border-white">
                <div className="icon-box">
                  <img 
                    className="mx-auto mb-4 h-10 w-10" 
                    src="https://kinsley.bslthemes.com/wp-content/uploads/2021/12/f-11.png" 
                    alt="icon" 
                  />
                  <h5 className="text-xl font-bold mb-3">
                    <span>Write</span>
                  </h5>
                  <p className="text-gray-600">
                    <span>kinsley.inbox@mail.com</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 p-30 bg-[#ecfafb]">
          <div className="row">
            <div className="w-full">
              <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24">
                <h2 className="text-3xl lg:text-5xl font-bold mb-5">
                  <span>Kinsley is Waiting for You!</span>
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  <span>
                    Consectetur adipisicing elit. Nihil, illum voluptate eveniet ex fugit ea delectus, 
                    sed voluptatem. Laborum accusantium libero commodi id officiis itaque esse adipisci, 
                    necessitatibus asperiores, illo odio.
                  </span>
                </p>
                <a 
                  href="/about/" 
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-4xl transition-colors duration-300 border-8 border-white"
                >
                  <span>More about us</span>
                </a>
              </div>
            </div>
            
            <div className="w-full">
              <div className="max-w-4xl mx-auto">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                    
                    {/* Email Input */}
                    <div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                  </div>
                  
                  {/* Message Textarea */}
                  <div>
                    <textarea
                      name="message"
                      placeholder="Message"
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                    ></textarea>
                  </div>
                  
                  {/* Submit Button */}
                  <div className="text-center">
                    <div className="flex flex-col items-center space-y-4">
                      <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full border-10 border-white transition-colors duration-300"
                      >
                        Send
                      </button>
                      <div className="text-sm text-gray-500 max-w-md">
                        *We promise not to disclose your personal information to third parties.
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;