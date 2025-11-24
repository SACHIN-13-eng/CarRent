import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DOMPurify from "dompurify";

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/blogs/${id}/`)
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch((err) => console.error("Error fetching blog:", err));
  }, [id]);

  if (!blog) {
    return <div className="text-center py-20 text-gray-500">Loading...</div>;
  }

  return (
    <article className="pt-28 pb-20 bg-gray-50 min-h-screen">
      {/* HERO IMAGE (reduced height, elegant overlay) */}
      <div className="relative w-full h-[320px] sm:h-[380px] overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60 flex items-center justify-center">
          <h1 className="text-white text-2xl sm:text-4xl font-bold text-center px-6 max-w-4xl leading-snug drop-shadow-lg">
            {blog.title}
          </h1>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8 sm:p-12 mt-[-3rem] relative z-10">
        {/* AUTHOR + DATE */}
        <p className="text-gray-500 text-sm sm:text-base mb-8 text-center">
          By{" "}
          <span className="font-semibold text-gray-800">
            {blog.author_name}
          </span>{" "}
          •{" "}
          {new Date(blog.created_at).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        {/* BLOG CONTENT */}
        <div
          className="prose prose-lg sm:prose-xl max-w-none text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(blog.content),
          }}
        ></div>

        {/* BACK BUTTON */}
        <div className="text-center mt-12">
          <Link
            to="/blogs"
            className="inline-block bg-[#ee9d1e] text-white px-8 py-3 rounded-xl font-semibold text-base hover:bg-[#f0ad3c] transition-all shadow-md"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogDetail;
