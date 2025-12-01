import React from 'react';
import { FaShippingFast, FaShieldAlt, FaHeadset, FaAward, FaUsers, FaSmile } from 'react-icons/fa';
import comp from '../../assets/comp.jpg';
const AboutUs = () => {
  
  const features = [
    {
      icon: FaShippingFast,
      title: 'Fast Shipping',
      description: 'Free delivery on orders over $50. Get your products in 2-3 business days.'
    },
    {
      icon: FaShieldAlt,
      title: 'Secure Payment',
      description: 'Your payments are 100% secure with our encrypted payment system.'
    },
    {
      icon: FaHeadset,
      title: '24/7 Support',
      description: 'Our customer support team is always here to help you with any questions.'
    },
    {
      icon: FaAward,
      title: 'Quality Guarantee',
      description: 'We stand behind every product with our 30-day money-back guarantee.'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers', icon: FaUsers },
    { number: '10K+', label: 'Products Available', icon: FaAward },
    { number: '100+', label: 'Brand Partners', icon: FaShieldAlt },
    { number: '24/7', label: 'Customer Support', icon: FaSmile }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
            About <span className="text-red-600">ShopEasy</span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            We're on a mission to make online shopping simple, secure, and enjoyable for everyone. 
            Since our founding, we've been committed to bringing you the best products at the best prices.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-blue-600 text-2xl sm:text-3xl" />
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 sm:mb-8">
              Our Story
            </h2>
            <div className="space-y-4 sm:space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p>
                Founded in 2015, ShopEasy started as a small local business with a simple vision: 
                to create an online shopping experience that puts customers first. What began as 
                a modest operation has grown into a trusted e-commerce platform serving thousands 
                of customers worldwide.
              </p>
              <p>
                We believe that shopping online should be effortless and enjoyable. That's why 
                we've built our platform with user experience at its core, offering intuitive 
                navigation, secure payments, and fast delivery.
              </p>
              <p>
                Our team carefully curates every product to ensure quality and value. We partner 
                with reputable brands and suppliers to bring you the latest trends and timeless 
                classics at competitive prices.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src={comp}
              alt="Our team working together"
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Why Choose Us
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to providing you with the best shopping experience possible
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                  <feature.icon className="text-blue-600 text-2xl sm:text-3xl" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Mission & Vision Section */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-200">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4">
                To democratize online shopping by making it accessible, affordable, and enjoyable 
                for everyone, while maintaining the highest standards of quality and customer service.
              </p>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                We strive to build lasting relationships with our customers by consistently 
                exceeding their expectations and providing value beyond just products.
              </p>
            </div>
            
            <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-200">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Our Vision
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4">
                To become the world's most customer-centric online marketplace, where people 
                can discover and purchase anything they need with confidence and ease.
              </p>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                We envision a future where shopping is seamless, sustainable, and brings 
                genuine joy to our customers' lives.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;