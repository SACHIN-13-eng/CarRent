import logo from "../../assets/image/logo.png";
import call from "../../assets/image/iconcall.png";
import Loc from "../../assets/image/iconlocation.png";
import Msg from "../../assets/image/iconmsg.png";
import Download1 from "../../assets/image/Download1.png";
import Download2 from "../../assets/image/Download2.png";
import { Link } from "react-router-dom";
import useFetchDetails from "../../hooks/useFetchDetails";

// ✅ individual social icons (recommended instead of a single image)
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { useEffect, useState } from "react";

const Footer = () => {
  const [carTypes, setCarTypes] = useState([]);
  const { details } = useFetchDetails();

  {
    /* fetch car types */
  }
  useEffect(() => {
    const fetchCarTypes = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/car_types_list/");
        const data = await res.json();
        setCarTypes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching car types:", error);
      }
    };
    fetchCarTypes();
  }, []);

  return (
    <>
      {/* Top Contact Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 m-5 sm:m-10 p-6 sm:p-10 rounded-2xl shadow-sm">
        <div className="flex gap-3 font-bold items-center">
          <img src={logo} alt="logo" className="w-12 h-8" /> Car Rental
        </div>

        {/* Address */}
        <div className="flex items-start gap-3">
          <img src={Loc} alt="location" className="w-10 h-10 sm:w-12 sm:h-12" />
          <span className="grid text-base sm:text-lg leading-tight">
            <span>Address</span>
            <span className="font-bold text-gray-800">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  details?.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className=""
              >
                {details?.address}
              </a>
            </span>
          </span>
        </div>

        {/* Email */}
        <div className="flex items-start gap-3">
          <img src={Msg} alt="message" className="w-10 h-10 sm:w-12 sm:h-12" />
          <span className="grid text-base sm:text-lg leading-tight">
            <span>Email</span>
            <span className="font-bold break-words text-gray-800">
              <a
                href={`mailto:${details?.email}`}
                className=""
              >
                {details?.email}
              </a>
            </span>
          </span>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-3">
          <img src={call} alt="call" className="w-10 h-10 sm:w-12 sm:h-12" />
          <span className="grid text-base sm:text-lg leading-tight">
            <span>Phone</span>
            <span className="font-bold text-gray-800">
              {" "}
              <a
                href={`tel:${details?.phone}`}
                className="font-bold text-gray-800"
              >
                +91 {details?.phone}
              </a>
            </span>
          </span>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-screen mt-2 px-6 sm:px-10 lg:px-20">
        <div className="lg:flex grid md:grid-cols-2 grid-cols-1 gap-10 justify-between">
          {/* About + Socials */}
          <div className="grid gap-6">
            <h1 className="font-bold text-lg sm:text-xl leading-relaxed max-w-sm">
              We provide affordable and reliable car rental services across
              India. Choose from a variety of vehicles and enjoy a smooth,
              comfortable journey every time you ride with us.
            </h1>

            {/* ✅ Social Media Icons */}
            <div className="flex gap-4 mt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#ee9d1e] transition"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#ee9d1e] transition"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#ee9d1e] transition"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#ee9d1e] transition"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          {/* Useful Links */}
          <div className="grid gap-2">
            <h1 className="font-bold text-2xl">Useful Links</h1>
            <ul className="space-y-1">
              <li>
                <Link to="/" className="hover:text-[#ee9d1e] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about-us"
                  className="hover:text-[#ee9d1e] transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-[#ee9d1e] transition"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="hover:text-[#ee9d1e] transition"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#ee9d1e] transition">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* ✅ Vehicle Categories */}
          <div className="grid gap-2">
            <h1 className="font-bold text-2xl">Vehicle Categories</h1>
            <ul>
              {carTypes.map((type, index) => (
                <li key={index}>
                  <Link
                    to={`/vehicles?type=${encodeURIComponent(
                      type.name || type
                    )}`}
                  >
                    {type.car_name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* App Download */}
          <div className="grid gap-5">
            <h1 className="font-bold text-2xl">Download App</h1>
            <img
              src={Download1}
              alt="Android"
              className="cursor-pointer w-40"
              onClick={() => window.open("https://play.google.com", "_blank")}
            />
            <img
              src={Download2}
              alt="Apple"
              className="cursor-pointer w-40"
              onClick={() =>
                window.open("https://www.apple.com/app-store/", "_blank")
              }
            />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center mt-10 border-t border-gray-200 pt-4">
        <h2 className="font-light text-gray-700">
          © {new Date().getFullYear()} Car Rental — Designed by Sachin
        </h2>
      </div>
    </>
  );
};

export default Footer;
