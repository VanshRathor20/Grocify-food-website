import React from 'react'
import Banner from '../Banner/Banner'
import Cards from '../Cards/Cards'
import products from "../ProductsList/ProductsList"

const CategoryPage = ({ title, bgImage,categories=[] }) => {

    let filterItems = categories.includes("All")
      ? products
      : products.filter((i) => categories.includes(i.category));
    

  const renderProduct = filterItems.map((i) => {
    return <Cards image={i.image} title={i.title} price={i.price}></Cards>;
  });
  return (
    <div>
      <Banner title={title} bgImage={bgImage}></Banner>
      <div className="grid sm:grid-cols-1 md:grid-cols-4 gap-9 py-20 mx-w-[1400px] mx-auto px-10 ">
        {renderProduct}
      </div>
    </div>
  );
};

export default CategoryPage