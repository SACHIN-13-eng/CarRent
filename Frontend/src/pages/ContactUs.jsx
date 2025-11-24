import React from "react";
import BookForm from "../component/BookForm";
import ContactUsImg from "../../src/assets/image/ContactUSImage.jpg";

import Blog from "../component/blog";
import Logos from "../component/Logo";

export default function ContactUs() {
  return (
    <>
      {/* Heading */}
      <div className="mt-28 sm:mt-32 text-4xl sm:text-5xl font-bold text-center mb-10">
        Contact Us
      </div>

      {/* Main Contact Section */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-10 lg:gap-20 px-4 sm:px-10 lg:px-20 py-10">
        {/* Left: Form */}
        <div className="w-full lg:w-1/3 bg-[#5937e0] rounded-2xl p-4 sm:p-2 shadow-xl">
          <BookForm />
        </div>

        {/* Right: Image */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <img
            src={ContactUsImg}
            alt="contact"
            className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-2xl shadow-lg"
          />
        </div>
      </div>

     
      {/* Blog + Logos */}
      <div className="mt-10">
        <Blog />
        <Logos />
      </div>
    </>
  );
}
