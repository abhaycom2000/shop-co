

import React from "react";

const ContactForm = () => (

  <div className="bg-[#000] rounded-2xl mx-auto my-8 px-8  py-12 max-w-4xl flex flex-col md:flex-row items-center justify-between shadow-lg">
    <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
      <h2 className="text-white text-3xl md:text-4xl font-extrabold leading-tight">
        STAY UPTO DATE ABOUT<br />OUR LATEST OFFERS
      </h2>
    </div>
    <form className="flex-1 flex flex-col items-center md:items-end gap-4 w-full max-w-md">
      <div className="flex items-center bg-white rounded-full px-6 py-3 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="gray" className="w-6 h-6 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 7.5v9A2.25 2.25 0 0119.5 18.75h-15A2.25 2.25 0 012.25 16.5v-9m19.5 0A2.25 2.25 0 0019.5 5.25h-15A2.25 2.25 0 002.25 7.5m19.5 0v.243a2.25 2.25 0 01-.977 1.874l-7.5 5.25a2.25 2.25 0 01-2.546 0l-7.5-5.25A2.25 2.25 0 012.25 7.743V7.5" />
        </svg>
        <input
          type="email"
          placeholder="Enter your email address"
          className="bg-transparent outline-none flex-1 text-gray-700 placeholder-gray-400 text-base"
        />
      </div>
      <button
        type="submit"
        className="bg-white rounded-full px-8 py-3 font-semibold text-black shadow hover:bg-gray-100 transition w-full"
      >
        Send Us For Notification
      </button>
    </form>
  </div>
);

export default ContactForm;
