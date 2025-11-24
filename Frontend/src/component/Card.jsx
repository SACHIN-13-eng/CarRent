import Group from "../assets/image/Group.png";
import G19 from "../assets/image/g19.png";
import G1651 from "../assets/image/g1651.png";
import { useNavigate } from "react-router-dom";

const Card = ({ items }) => {
  const Navigate = useNavigate();

  const gotoDetails = (carId) => {
    Navigate(`/vehicles/detail/${carId}`);
  };

  return (
    <>
      <div className="w-[380px] h-[440px] bg-[#fafafa] rounded-2xl shadow-md p-5 flex flex-col justify-between">
        <div className="w-full h-56 bg-gray-100 flex items-center justify-center rounded-xl overflow-hidden mb-4">
          <img
            src={`http://127.0.0.1:8000${items?.car_image1}`}
            alt="car1"
            className="object-contain w-full h-full"
          />
        </div>

        <div className="grid gap-6">
          <div className="m-1 flex justify-between">
            <span>
              <h1 className="text-2xl font-bold">
                {items.car_name} <br />{" "}
              </h1>
              <span className="font-light"> {items.car_type?.car_name}</span>
            </span>
            <span>
              <h1 className="text-2xl font-bold text-[#5937e0]">
                {items.car_rent}
                <br />{" "}
              </h1>
              <span className="font-light"> per day</span>
            </span>
          </div>

          <div className=" flex justify-between items-center">
            <div className="flex gap-2 ">
              <img src={Group} alt="Group" className="w-5 h-5" />{" "}
              <h1 className="font-light">{items.car_gearbox}</h1>
            </div>
            <div className="flex gap-2">
              <img src={G19} alt="G19" className="w-5 h-5" />
              <h1 className="font-light">{items.car_fuel}</h1>{" "}
            </div>
            <div className="flex gap-2">
              <img src={G1651} alt="G1651" className="w-5 h-5" />
              <h1 className="font-light">
                {items.car_aircondition === "Yes" ? "Air Conditioner" : ""}
              </h1>
            </div>
          </div>

          <button
            className="bg-[#5937e0] p-4 mt-3 rounded-2xl text-white font-bold cursor-pointer"
            onClick={() => gotoDetails(items.id)}
          >
            View Details
          </button>
        </div>
      </div>
    </>
  );
};

export default Card;
