import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination,Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/blogs/")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <section className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-[rgb(89,55,224)] mb-12">
        Our Latest Blog Posts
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
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id}>
              <BlogCard blog={blog} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Arrows below slider */}
        <div className="flex justify-center gap-8 mt-8">
          <button
            ref={prevRef}
            className="px-5 py-2 bg-[#5937e0] text-white rounded-full shadow-md hover:bg-[#4327c8] transition"
          >
            ← Prev
          </button>
          <button
            ref={nextRef}
            className="px-5 py-2 bg-[#ee9d1e] text-white rounded-full shadow-md hover:bg-[#f0ad3c] transition"
          >
            Next →
          </button>
        </div>
      </div>

      {blogs.length === 0 && (
        <div className="text-center text-gray-400 mt-20 text-lg">
          No blogs available yet. Please check back soon!
        </div>
      )}
    </section>
  );
};

/* Blog Card Component */
const BlogCard = ({ blog }) => (
  <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
    <div className="relative overflow-hidden">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </div>
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-800 group-hover:text-[rgb(89,55,224)] transition-colors duration-300">
        {blog.title}
      </h2>
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
        {blog.short_description}
      </p>
      <div className="flex items-center justify-between pt-3">
        <span className="text-gray-500 text-xs">
          {blog.author_name} •{" "}
          {new Date(blog.created_at).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
        <Link
          to={`/blogs/${blog.id}`}
          className="text-[#ee9d1e] font-semibold hover:underline text-sm"
        >
          Read More →
        </Link>
      </div>
    </div>
  </div>
);

export default Blog;
