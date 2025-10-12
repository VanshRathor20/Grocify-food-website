import React from "react";
import Banner from "../Banner/Banner";
import CategoryPage from "../CategoryPage/CategoryPage";
import bgImage from "../../assets/seafood-banner.jpg";

const SeaFood = () => {
  return (
    <div>
      {/* <Banner></Banner> */}
      <CategoryPage
        title="Meat & SeaFood"
        bgImage={bgImage}
        categories={["SeaFood"]}
      ></CategoryPage>
    </div>
  );
};

export default SeaFood;
