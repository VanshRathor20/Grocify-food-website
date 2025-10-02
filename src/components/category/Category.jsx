import React from 'react'
import Heading from '../Heading/Heading'
import FruitCategory from "../../assets/fruits-and-veggies.png"
import SeaFoodCategory from "../../assets/meat-and-seafood.png"
import DairyCategory from "../../assets/dairy-and-eggs.png"
import Button from '../Button/Button'


const category = [
  {
    id: 1,
    title: "Fruits & Veggies",
    description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    image: FruitCategory,
  },
  {
    id: 2,
    title: "Meat & SeaFood",
    description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    image: SeaFoodCategory,
  },
  {
    id: 3,
    title: "Dairy & Eggs",
    description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    image: DairyCategory,
  },
];

const Category = () => {
    const renderCards = category.map(i => {
      return (
        <div key={i.id} className="flex-1 basis-[300px] mt-20 ">
          {/* Card Image */}
          <div className="min-h-[30vh] w-full relative -mb-15">
            <img className="absolute bottom-0" src={i.image} alt={i.title} />
          </div>
          {/* card content */}
          <div className="bg-zinc-100 rounded-lg pt-17 p-8">
            <h3 className="text-3xl text-zinc-800 mt-4 font-bold">{i.title}</h3>
            <p className="text-zinc-600 mt-3 mb-7 md:text-lg text-md md:leading-8 leading-6">
              {i.description}
            </p>
            <Button content="See All" />
          </div>
        </div>
      );
    });

  return (
    <section className='max-w-[1400px] mx-auto px-10 py-20'>
        
        <Heading highlight="Shop" content="by Category"></Heading>

        {/* Cards */}
        <div className='md:flex gap-10 flex-wrap md:mt-15 mt-10'>
            {renderCards}
        </div>


    </section>
  )
}

export default Category
