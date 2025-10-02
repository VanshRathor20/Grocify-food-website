import React from "react";
import Heading from "../Heading/Heading";
import {
  TbCircleNumber1Filled,
  TbCircleNumber2Filled,
  TbCircleNumber3Filled,
  TbCircleNumber4Filled,
} from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";

import { BsTruck } from "react-icons/bs";

const Process = () => {
  const renderSteps = process.map((i) => {
    return (
      <div key={i} className={`flex-1  ${i.id%2===0?'md:-mt-100':''} basis-[300px] mt-15`} >
        <span className="flex justify-center items-center text-8xl outline-dashed rounded-full  outline-[3px] outline-offset-7 h-15 w-15 text-white bg-zinc-800 outline-zinc-800 mx-auto">
          {i.number}
        </span>

        <div className="flex items-center mt-15 gap-7">
          <div className="w-15 h-15  bg-gradient-to-b from-orange-400 to-orange-500 rounded-full text-white flex justify-center items-center">
            <span className="text-3xl">{i.icon}</span>
          </div>
          <div className="flex-1">
            <h4 className="text-xl text-zinc-800 font-bold">{i.title}</h4>
            <p className="text-zinc-800 mt-2">{i.para}</p>
          </div>
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto py-20 px-10">
        <div className="w-fit mr-auto">
          <Heading highlight="Our" content="Process" />
        </div>

        {/* render steps */}
        <div className="md:flex flex-wrap gap-y-18 gap-x-10 justify-center items-center md:mt-20 mt-10 md:pt-50">
            {renderSteps}
        </div>
      </div>
    </section>
  );
};

export default Process;

const process = [
  {
    id: 1,
    number: <TbCircleNumber1Filled></TbCircleNumber1Filled>,
    title: "Sourcing",
    para: " It is a long established fact that a reader",
    icon: <PiPlant />,
  },
  {
    id: 2,
    number: <TbCircleNumber2Filled></TbCircleNumber2Filled>,
    title: "Manufacturing",
    para: " It is a long established fact that a reader",
    icon: <PiFactory />,
  },
  {
    id: 3,
    number: <TbCircleNumber3Filled></TbCircleNumber3Filled>,
    title: "Quality Control",
    para: " It is a long established fact that a reader",
    icon: <SlBadge />,
  },
  {
    id: 4,
    number: <TbCircleNumber4Filled></TbCircleNumber4Filled>,
    title: "Logistic",
    para: " It is a long established fact that a reader",
    icon: <BsTruck />,
  },
];
