import React from 'react'

const Heading = ({ highlight, content }) => {
  return (
    <div className="py-20">
      <div className="w-fit mx-auto">
        <h2 className="text-zinc-800 text-4xl font-semibold md:font-bold md:text-5xl">
          <span className="text-orange-500">{highlight}</span> {content}
        </h2>
        <div className="bg-orange-500 h-1 w-25 md:w-30 mt-4 md:mt-6 ml-auto"></div>
      </div>
    </div>
  );
};

export default Heading