import bgImage from "../assets/image/bgimageherosection.png";
import BookForm from "./BookForm";
import { Link } from "react-router-dom";
const HeroSection = () => {
  return (
    <>
      <div className="bg-[rgb(89,55,224)] mt-30 md:h-screen h-280 p-15  rounded-4xl  backdrop:blur-lg relative">
        <div className="absolute top-1/3 left-1/4">
          <img src={bgImage} alt="car-img" />
        </div>
        <div className="text-white h-10 lg:w-1/2 md:left-10   font-bold grid lg:gap-10 gap-5 absolute lg:top-1/3 ">
          <h1 className="lg:text-6xl text-4xl">
            Experience the road like never before
          </h1>
          <p className="">
            Discover the freedom of the open road with our premium car rental
            service. Choose from a wide range of luxury, family, and
            budget-friendly cars — all maintained to perfection. Whether it’s a
            weekend getaway or a long-distance trip, we make every journey
            smooth, safe, and unforgettable.
          </p>

          <button className="w-40 h-10 p-2 rounded-2xl bg-[#ee9d1e] cursor-pointer">
            <Link
              to="/vehicles"
              className="block w-full h-full text-white font-semibold"
            >
              View All Cars
            </Link>
          </button>
        </div>
        <div className="absolute lg:top-14 md:top-78 top-100 lg:right-44 md:right-60 right-10 lg:w-100  bg-white rounded-2xl   shadow-xl">
          <BookForm />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
