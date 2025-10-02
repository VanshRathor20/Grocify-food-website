import React from 'react'
import Button from '../Button/Button'
import FruitsSet from "../../assets/fresh-fruits.png"

const Discount = () => {
  return (
    <section
      className="bg-zinc-100 bg-no-repeat bg-right bg-contain"
      style={{ backgroundImage: `url(${FruitsSet})` }}
    >
      <div className="md:bg-transparent bg-zinc-100 max-w-[1400px] mx-auto px-10 py-10 flex md:flex-row flex-col">
        <span className="md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90  md:self-center ">
          20%
        </span>
        <div className="max-w-[700px]">
          <h3 className="md:text-7xl text-4xl text-zinc-800 font-bold mt-3">
            First Order Discount
          </h3>

          <p className="text-zinc-6600 my-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ex
            tempora quod repellat quaerat, neque ut corporis laudantium
            consequuntur, delectus deleniti assumenda, amet repudiandae. Rerum
            quae est possimus dolor quis!
          </p>

          <Button content="Get a Discount" />
        </div>
      </div>
    </section>
  );
}

export default Discount