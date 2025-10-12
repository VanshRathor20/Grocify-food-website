import React from 'react'

const Banner = ({ title, bgImage }) => {
  return (
    <div
      className=" h-[50vh] py-30 mt-30 flex justify-center items-center bg-center bg-cover relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h2 className="text-5xl bg-white text-zinc-800 rounded-xl font-bold p-5 z-10">
        {title}
      </h2>
      <div className='bg-black/40 absolute inset-0'></div>
    </div>
  );
};

export default Banner