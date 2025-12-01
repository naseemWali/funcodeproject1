import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-800 border-t border-gray-200">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6">
              Shop<span className="text-blue-600">Easy</span>
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
              Your one-stop destination for all your shopping needs. We offer quality products with fast delivery and excellent customer service.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              {[
                { icon: FaFacebookF, color: 'hover:text-blue-600' },
                { icon: FaTwitter, color: 'hover:text-blue-400' },
                { icon: FaInstagram, color: 'hover:text-pink-600' },
                { icon: FaLinkedinIn, color: 'hover:text-blue-700' },
                { icon: FaYoutube, color: 'hover:text-red-600' }
              ].map((SocialIcon, index) => (
                <a
                  key={index}
                  href="#"
                  className={`bg-gray-100 text-gray-600 p-2 sm:p-3 rounded-lg transition-all duration-300 transform hover:scale-110 ${SocialIcon.color} hover:bg-gray-200`}
                >
                  <SocialIcon.icon className="text-sm sm:text-base" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-gray-900">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              {['Home', 'Products', 'About Us', 'Contact', 'Blog', 'FAQ'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 text-sm sm:text-base block py-1"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-gray-900">Categories</h4>
            <ul className="space-y-2 sm:space-y-3">
              {['Men\'s Fashion', 'Women\'s Fashion', 'Kids & Babies', 'Electronics', 'Home & Garden', 'Sports'].map((category) => (
                <li key={category}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 text-sm sm:text-base block py-1"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-gray-900">Contact Us</h4>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-600 text-sm sm:text-base">
                  123 Shopping Street<br />
                  City, State 12345
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-blue-600 flex-shrink-0" />
                <span className="text-gray-600 text-sm sm:text-base">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-600 flex-shrink-0" />
                <span className="text-gray-600 text-sm sm:text-base">support@shopeasy.com</span>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="mt-6 sm:mt-8">
              <h5 className="font-semibold mb-3 text-sm sm:text-base text-gray-900">Newsletter</h5>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm sm:text-base focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 flex-1 text-gray-800 placeholder-gray-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm sm:text-base whitespace-nowrap font-medium">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <p className="text-gray-500 text-xs sm:text-sm text-center md:text-left">
              © {currentYear} ShopEasy. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end space-x-4 sm:space-x-6 text-xs sm:text-sm">
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200">
                Return Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200">
                Shipping Info
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;