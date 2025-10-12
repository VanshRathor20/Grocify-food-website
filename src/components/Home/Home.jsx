import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from "../Hero/Hero"
import Category from '../category/Category'
import Values from '../Values/Values'  
import Products from '../Products/Products'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Testimonials from '../Testimonials/Testimonials'
import Footer from '../Footer/Footer'



const Home = () => {
  return (
    <>
      {/* <Navbar></Navbar> */}
      <Hero></Hero>
      <Category></Category>
      <Values></Values>
      <Products></Products>
      <Discount />
      <Process />
      <Testimonials />
      {/* <Footer /> */}

    </>
  );
}

export default Home;