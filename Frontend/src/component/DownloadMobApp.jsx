import React from "react";
import Phone from "../assets/image/mob.png";

import Download1 from "../assets/image/Download1.png";
import Download2 from "../assets/image/Download2.png";

const MobApp = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between max-w-screen-xl mx-auto px-6 py-16">
      {/* Text Section */}
      <div className="lg:w-1/2 text-center lg:text-left">
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
          Download Mobile App
        </h1>
        <p className="mt-6 text-gray-700 leading-relaxed">
          Book your ride anytime, anywhere with our easy-to-use mobile app.
          Browse cars, compare prices, track your booking, and enjoy seamless
          customer support — all from your smartphone. Download now and make
          your next trip simpler, faster, and smarter.
        </p>

        {/* Download Buttons */}
        <div className="flex flex-wrap gap-4 justify-center lg:justify-start mt-8">
          <img
            src={Download1}
            alt="Android App Download"
            className="cursor-pointer w-40 hover:scale-105 transition-transform"
            onClick={() => window.open("https://play.google.com", "_blank")}
          />
          <img
            src={Download2}
            alt="Apple App Download"
            className="cursor-pointer w-40 hover:scale-105 transition-transform"
            onClick={() =>
              window.open("https://www.apple.com/app-store/", "_blank")
            }
          />
        </div>
      </div>

      {/* Phone Images Section */}
      <div className="relative lg:w-1/2 flex justify-center mt-10 lg:mt-0">
        <img src={Phone} alt="phone front" className="relative w-80 z-10" />
      </div>
    </section>
  );
};

export default MobApp;
