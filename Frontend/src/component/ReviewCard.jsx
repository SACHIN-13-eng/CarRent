import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/reviews/")
      .then((res) => res.json())

      .then((data) => {
        console.log("Fetched reviews =>", data);
        setReviews(data);
      })

      .catch((err) => console.error("Error fetching reviews:", err));
  }, []);
  return (
    <section className=" ">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-[rgb(2,1,10)] mb-12">
        What Our Customers Say
      </h1>
      <div className="max-w-7xl mx-auto px-6">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-16"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Arrows below slider */}
        <div className="flex justify-center gap-8 mt-8">
          <button
            ref={prevRef}
            className="px-5 py-2 bg-[#5937e0] text-white rounded-full shadow-md hover:bg-[#4327c8] transition"
          >
            {" "}
            Previous
          </button>
          <button
            ref={nextRef}
            className="px-5 py-2 bg-[#5937e0] text-white rounded-full shadow-md hover:bg-[#4327c8] transition"
          >
            {" "}
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ review }) => (
  <div className="w-[340px] h-[400px] bg-amber-50 rounded-2xl shadow-lg flex flex-col justify-between relative overflow-hidden">
    {/* Top Section */}
    <div className="relative flex-grow px-8 pt-10 pb-8 flex flex-col items-center text-center">
      <h1 className="absolute left-7 top-2 text-7xl text-blue-700">“</h1>

      {/* Review Text */}
      <p className="text-[17px] text-[#222]  font-medium leading-relaxed mt-5">
        {review.comment}
      </p>
    </div>

    {/* Bottom Purple Section */}
    <div className="relative bg-[#7050ef] w-full h-[110px] rounded-b-2xl flex flex-col items-center justify-end pb-4">
      {/* Reviewer Image */}
      <div className="absolute -top-15 w-20 h-20 rounded-full border-[5px] border-white overflow-hidden bg-gray-300 shadow-md">
        {
          <img
            src={review.profile_image}
            alt="Reviewer"
            className="w-full h-full object-cover"
          />
        }
      </div>

      {/* Company and Name */}
      <p className="text-gray-200 text-sm mt-6">{review.name}</p>
      <h3 className="text-white font-semibold text-base">{review.company}</h3>
      <div className="flex mt-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`text-yellow-400 ${
              i < review.rating ? "opacity-100" : "opacity-30"
            }`}
          >
            ★
          </span>
        ))}
      </div>

    </div>
  </div>
);

export default Review;
