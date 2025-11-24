import Logo1 from "../../src/assets/image/Logo1.png";
import Logo2 from "../../src/assets/image/Logo2.png";
import Logo3 from "../../src/assets/image/Logo3.png";
import Logo4 from "../../src/assets/image/Logo4.png";
import Logo5 from "../../src/assets/image/Logo5.png";
import Logo6 from "../../src/assets/image/Logo6.png";

const Logos = () => {
  return (
    <div className="max-w-screen-xl mx-auto bg-[#fafafa] mt-20 mb-10 rounded-3xl flex flex-wrap justify-center gap-6 sm:gap-10 p-6 sm:p-10 items-center">
      {[Logo1, Logo2, Logo3, Logo4, Logo5, Logo6].map((logo, index) => (
        <img
          key={index}
          src={logo}
          alt={`logo-${index + 1}`}
          className="w-24 sm:w-28 md:w-32 lg:w-36 h-auto object-contain transition-transform duration-300 hover:scale-105"
        />
      ))}
    </div>
  );
};

export default Logos;
