import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'
import bgImage from "../../assets/fruits-banner.jpg"

const Fruits = () => {
  return (
    <div>
      {/* <Banner></Banner> */}
      <CategoryPage
        title="Fruits & Veggies"
        bgImage={bgImage}
        categories={["Fruits","Vegetables"]}
      />
    </div>
  );
}

export default Fruits