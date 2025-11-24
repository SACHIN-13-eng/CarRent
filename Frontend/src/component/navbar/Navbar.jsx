import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/image/logo.png";
import call from "../../assets/image/icon+bg.png";
import { Menu, X } from "lucide-react";
import useFetchDetails from "../../hooks/useFetchDetails";

const links = [
  { menuName: "Home", link: "/" },
  { menuName: "Vehicles", link: "/vehicles" },
  { menuName: "About-us", link: "/about-us" },
  { menuName: "Contact-us", link: "/contact-us" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { details } = useFetchDetails();

  // Scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md flex items-center justify-between px-8 lg:px-16 py-5">
      {/* Logo */}
      <div className="flex items-center gap-3 text-2xl font-semibold text-gray-900">
        <img src={logo} alt="logo" className="w-20 h-12" />
        <span>Car Rental</span>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-14 lg:gap-20 text-xl font-bold">
        {links.map((item, index) => (
          <li key={index}>
            <Link
              to={item.link}
              className={`transition-all duration-300 hover:text-[#ee9d1e] ${
                location.pathname === item.link
                  ? "text-[#ee9d1e]"
                  : "text-gray-800"
              }`}
            >
              {item.menuName}
            </Link>
          </li>
        ))}
      </ul>

      {/* Need Help Section */}
      <div className="hidden md:flex items-center gap-3 text-lg font-medium text-gray-700">
        <img src={call} alt="call" className="w-14" />
        <div>
          <p className="text-base text-gray-500 leading-tight">Need help?</p>

          <p className="font-bold text-gray-900 text-lg">
            <a
              href={`tel:${details?.phone}`}
              className="font-bold text-gray-800"
            >
              +91 {details?.phone}
            </a>
          </p>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={32} /> : <Menu size={32} />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-4 md:hidden">
          {links.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className="py-3 text-lg font-semibold text-gray-800 hover:text-[#ee9d1e]"
            >
              {item.menuName}
            </Link>
          ))}
          <div className="mt-4 flex items-center gap-2">
            <img src={call} alt="call" className="w-10" />
            <div className="text-center">
              <p className="text-sm text-gray-500">Need help?</p>
              <p className="font-bold text-gray-900">
                {details?.phone || "+91 0000000000"}
              </p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
