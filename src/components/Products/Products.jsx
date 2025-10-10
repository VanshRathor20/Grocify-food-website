import React from "react";
import Heading from "../Heading/Heading";
import { useState } from "react";
import Cards from "../Cards/Cards";
import ProductList from "../ProductsList/ProductsList";
import { Link } from "react-router-dom";

const Products = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setactiveTab] = useState("All");

  // filtering logic
  let filterItems =
    activeTab === "All"
      ? ProductList
      : ProductList.filter((item) => item.category === activeTab);

  const renderCards = filterItems.slice(0, 8).map((i) => {
    return <Cards image={i.image} title={i.title} price={i.price} />;
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto py-20 px-10">
        <Heading highlight="Our" content="Products"></Heading>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 justify-center mt-10">
          {categories.map((i) => {
            return (
              <button
                key={i}
                className={` px-5 py-2 text-lg  rounded-lg cursor-pointer ${
                  activeTab === i
                    ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white"
                    : "bg-zinc-100"
                }`}
                onClick={() => setactiveTab(i)}
              >
                {i}
              </button>
            );
          })}
        </div>

        {/* Products List */}
        <div className=" grid md:grid-cols-4 grid-cols-1 gap-8 mt-50">
          {renderCards}
        </div>

        {/* Button View All  */}
        <div className="mt-10 mx-auto w-fit">
          {/* <Link
            to={i.path}
            className="bg-linear-to-b from-orange-400 to-orange-500 hover:scale-105 transition-all duration-300 cursor-pointer md:px-14 px-8 mt-10 text-white md:text-lg text-md font-semibold py-6 bg-orange-500 rounded-lg"
          >
            See All
          </Link> */}
        </div>
      </div>
    </section>
  );
};

export default Products;
