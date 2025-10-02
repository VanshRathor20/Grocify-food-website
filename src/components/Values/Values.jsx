import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import Basket from "../../assets/basket-full-vegetables.png";

const Values = () => {
  const leftValues = values.slice(0, 2).map((i) => {
    return (
      <div
        key={i}
        className="md:flex flex md:flex-row-reverse mt-10 items-center gap-7  mb-20"
      >
        <div>
          <span className="flex justify-center items-center w-15 h-15 rounded-full md:text-3xl text-2xl text-white bg-gradient-to-b from-orange-400 to-orange-500">
            {i.icon}
          </span>
        </div>
        <div className="md:text-right">
          <h4 className="text-3xl font-semibold text-zinc-800">{i.title}</h4>
          <p className="text-zinc-600 text-lg mt-2">{i.para}</p>
        </div>
      </div>
    );
  });

  const rightValues = values.slice(2).map((i) => {
    return (
      <div key={i} className="flex  mt-10 items-center gap-7 mb-20 ">
        <div>
          <span className="flex justify-center items-center w-15 h-15 rounded-full md:text-3xl text-2xl text-white bg-gradient-to-b from-orange-400 to-orange-500">
            {i.icon}
          </span>
        </div>
        <div className="">
          <h4 className="text-3xl font-semibold text-zinc-800">{i.title}</h4>
          <p className="text-zinc-600 text-lg mt-2">{i.para}</p>
        </div>
      </div>
    );
  });
  return (
    <div>
      <div className="max-w-[1400px] mx-auto py-10 md:gap-15">
        <Heading highlight="Our" content="Values"></Heading>

        <div className="flex md:flex-row flex-col gap-5 p-10 ">
          {/* Left values */}
          <div className="flex flex-col justify-between min-h-100 mb-5 ">
            {leftValues}
          </div>

          <div className="md:flex hidden w-1/2">
            <img src={Basket} alt="vegetable basket img" />
          </div>

          {/* Right values */}
          <div className="flex flex-col justify-between min-h-100 ">
            {rightValues}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Values;

const values = [
  {
    id: 1,
    title: "Trust",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <FaHeart></FaHeart>,
  },
  {
    id: 2,
    title: "Always Fresh",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <FaLeaf></FaLeaf>,
  },
  {
    id: 3,
    title: "Food Safety",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <FaShieldAlt></FaShieldAlt>,
  },
  {
    id: 4,
    title: "100% Organic",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <FaSeedling></FaSeedling>,
  },
];
