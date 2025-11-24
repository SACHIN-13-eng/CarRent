import Card from "./Card";
import Car1 from "../assets/image/car1.png";
import Img5 from "../assets/image/img5.png";
import Img1 from "../assets/image/img1.png";
import Img2 from "../assets/image/img2.png";
import Img3 from "../assets/image/img3.png";
import Img4 from "../assets/image/img4.png";
import { useEffect, useState } from "react";

const Cars = ({ data }) => {
  return (
    <>
      <div className="grid place-content-around gap-4 place-items-center md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 grid-cols-1">
        {data?.map((items, index) => {
          return (
            <Card key={index} items={items} />
          );
        })}
      </div>
    </>
  );
};

export default Cars;
