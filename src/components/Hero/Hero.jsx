import React from 'react'
import grocery from "../../assets/grocery.png";
import Button from '../Button/Button';
const Hero = () => {
  return (
    <div>
      <section>
        <div className="flex-wrap max-w-[1400px] mx-auto md:pt-15 pt-20  flex md:flex-row flex-col items-center justify-between mt-14 min-h-screen] ">
          {/* Hero Content */}
          <div>
            <span className="bg-orange-200 rounded-full p-2 text-orange-600 text-lg py-2 px-5 ">
              Export Best Quality...
            </span>

            <h1 className=" md:text-7xl/21 text-5xl/14 font-bold font-200 mt-8">
              Tasty Organic <br />
              <span className="md:text-7xl/21 text-5xl/14 text-orange-500 font-bold font-200">
                Fruits
              </span>{" "}
              &{" "}
              <span className="md:text-7xl/21 text-5xl/14 text-orange-500">
                Veggies <br />
              </span>
              In Your City
            </h1>

            <p className="mt-8 text-zinc-800 md:text-lg text-md">
              Bread for a high content of beneficial substances. Our products
              are <br /> all fresh and healthy.
            </p>

            <Button content="Shop Now"></Button>
          </div>

          {/* Hero Image */}
          <div className="flex-1 mt-10 p-10">
            <img src={grocery} alt="Hero Image" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero