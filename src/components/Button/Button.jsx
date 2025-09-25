import React from 'react'

const Button = ({content}) => {
  return (
    <div>
      <button className="bg-linear-to-b from-orange-400 to-orange-500 hover:scale-105 transition-all duration-300 cursor-pointer px-14 mt-10 text-white md:text-lg text-md font-semibold py-6 bg-orange-500 rounded-lg">
        {content}
      </button>
    </div>
  );
}

export default Button