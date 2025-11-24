import React from "react";
import feature from "../assets/image/aboutimg2.jpg";
import video from "../assets/image/aboutvidieo.png";
import MobApp2 from "../component/ui/DownloadmobApp2";
import ReviewCard from "../component/ReviewCard";

import Looking from "../component/Looking";
import FAQAccordion from "../component/FAQAccordion";

export default function AboutUs() {
  const points = [
    "Choose from a wide range of premium and budget-friendly vehicles for every journey.",
    "Enjoy flexible rental durations — from a few hours to several days or even weeks.",
    "Experience hassle-free booking, transparent pricing, and zero hidden charges.",
    "24/7 roadside assistance and customer support to ensure a smooth drive.",
  ];

  return (
    <>
      {/* Heading */}
      <div className="mt-30 text-5xl font-bold text-center">About Us</div>

      {/* Intro section */}
      <div className="flex flex-col lg:flex-row gap-10 mt-10 m-20 p-2">
        <div>
          <h1 className="text-6xl font-bold">
            Where every drive feels extraordinary
          </h1>
        </div>

        <div className="grid gap-4">
          <h1 className="text-3xl font-bold">Variety of Brands</h1>
          <p>
            We partner with leading car brands to bring you an exceptional range
            of vehicles — from luxury sedans and sporty convertibles to compact
            hatchbacks and family SUVs. Whatever your travel style, we have the
            perfect ride waiting for you.
          </p>

          <h1 className="text-3xl font-bold">Maximum Freedom</h1>
          <p>
            Hit the road on your terms! Our flexible rental plans allow you to
            choose when and where to start or end your trip, giving you total
            freedom to explore new destinations at your own pace.
          </p>
        </div>

        <div className="grid gap-4">
          <h1 className="text-3xl font-bold">Awesome Support</h1>
          <p>
            Our dedicated support team is always ready to assist you — from
            booking guidance to on-road emergencies. Drive with confidence
            knowing help is just a call away.
          </p>

          <h1 className="text-3xl font-bold">Flexibility On The Go</h1>
          <p>
            Whether you’re planning a quick getaway or a long-term trip, we
            provide complete flexibility with easy booking, instant
            modifications, and quick returns — all through our mobile app or
            website.
          </p>
        </div>
      </div>

      {/* Video section */}
      <div className="flex justify-center my-20">
        <div className="relative w-[1296px] h-[600px] rounded-[20px] overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-2xl object-cover"
          >
            <source src="src/assets/video/car_rent_video.mp4" type="video/mp4" />
          </video>
         
        </div>
      </div>

      {/* Stats section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mt-10 mb-10 px-5">
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
          <h2 className="text-4xl font-bold text-[#5937e0]">25K+</h2>
          <p className="mt-2 text-gray-600 font-semibold">Happy Customers</p>
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
          <h2 className="text-4xl font-bold text-[#ee9d1e]">120+</h2>
          <p className="mt-2 text-gray-600 font-semibold">Premium Vehicles</p>
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
          <h2 className="text-4xl font-bold text-[#5937e0]">10+</h2>
          <p className="mt-2 text-gray-600 font-semibold">Years Experience</p>
        </div>
      </div>

      {/* Features section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-10 ml-25">
        <section className="flex flex-col py-16 px-6 md:px-12 bg-white text-gray-800">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8">
              Unlock unforgettable memories on the road
            </h1>
            <p className="text-gray-600 text-base md:text-lg mb-10">
              Every trip is a story waiting to be written — and we’re here to
              make yours effortless. From weekend getaways to business travels,
              we help you experience the joy of driving with unmatched comfort
              and reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
            {points.map((text, index) => (
              <div key={index} className="flex items-start gap-3">
                <i className="fa-solid fa-circle-check text-indigo-600 text-xl mt-1"></i>
                <p className="text-gray-700 text-sm md:text-base">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <div>
          <img
            className="w-[550px] h-[549px] rounded-[20px] rotate-180 opacity-100"
            src={feature}
            alt="feature car"
          />
        </div>
      </div>

      {/* Mobile app download */}
      <MobApp2 />
      {/* customer review */}

      <div className="">
        <ReviewCard />
       
      </div>

      {/* Rental Q/A */}
      <FAQAccordion />
      {/* looking for car */}
      <Looking />
    </>
  );
}
