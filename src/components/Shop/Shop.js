
import React from 'react';


const Shop = () => {
  return (
    <section className="bg-gray-50 min-h-screen flex flex-col items-center justify-center px-4 py-12 pt-24">
      <div className="relative w-full max-w-4xl mx-auto text-center">
        {/* Decorative stars */}
        <span className="absolute left-0 top-1/3 hidden md:block">
          <svg width="60" height="60" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 0C44.4183 22.3867 57.6133 35.5817 80 40C57.6133 44.4183 44.4183 57.6133 40 80C35.5817 57.6133 22.3867 44.4183 0 40C22.3867 35.5817 35.5817 22.3867 40 0Z" fill="black"/>
          </svg>
        </span>
        <span className="absolute right-0 top-0 hidden md:block">
          <svg width="100" height="100" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M60 0C66.6274 33.5801 86.4201 53.3726 120 60C86.4201 66.6274 66.6274 86.4201 60 120C53.3726 86.4201 33.5801 66.6274 0 60C33.5801 53.3726 53.3726 33.5801 60 0Z" fill="black"/>
          </svg>
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
          FIND CLOTHES<br className="hidden md:block" />THAT MATCHES<br className="hidden md:block" />YOUR STYLE
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
        </p>
        <button className="bg-black text-white text-lg font-semibold rounded-full px-10 py-4 mb-12 hover:bg-gray-800 transition duration-200">
          Shop Now
        </button>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 mt-4">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900">200+</div>
            <div className="text-gray-600 mt-2">International Brands</div>
          </div>
          <div className="hidden md:block h-12 border-l border-gray-300 mx-4"></div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900">2000+</div>
            <div className="text-gray-600 mt-2">High-Quality Products</div>
          </div>
          <div className="hidden md:block h-12 border-l border-gray-300 mx-4"></div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900">30,000+</div>
            <div className="text-gray-600 mt-2">Happy Customers</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;