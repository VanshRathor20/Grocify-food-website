import React, { useState,useEffect } from "react";
import { IoHeartSharp } from "react-icons/io5";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import { IoMenu } from "react-icons/io5";
import { Link } from "react-router-dom";


const Navbar = () => {
  const [showmenu, setshowmenu] = useState(false);
  const [isScrolled, setisScrolled] = useState(false)

  const toggleMenu = () => {
    setshowmenu(!showmenu);
  };

  useEffect(()=>{
    const handleScroll=()=>{
      setisScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll);
    // return()=>window.remove.addEventListener("scroll", handleScroll);

  },[])


  return (
    <>
      <header >
        <nav
          className={`bg-white max-w-[1400px] mx-auto md:h-[14vh] h-[10vh] px-10 flex justify-between items-center fixed top-0 left-0 right-0 z-50 `}
        >
          {/* LOGO */}
          <Link className="font-bold text-3xl cursor-pointer" to="/">
            Gr<span className="text-orange-500 uppercase">O</span>cify
          </Link>

          {/* Desktop Menu */}
          <ul className="md:flex sm:hidden gap-10 text-md items-center">
            <li>
              <a
                className="font-semibold text-orange-500 tracking-wider"
                href="#"
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
                href="#"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
                href="#"
              >
                Process
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
                href="#"
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/*  Nav Action*/}
          <div className="flex items-center gap-x-5">
            {/* Search Box */}
            <div className="md:flex hidden rounded-full border-orange-500 border-3 px-3 py-2">
              <input
                className="focus:outline-none flex-1 h-[5vh] "
                type="text"
                name="text"
                id="text"
                placeholder="Search... "
              />
              <button className="bg-gradient-to-b from-orange-400 to-orange-500 bg-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full ">
                <IoSearch></IoSearch>
              </button>
            </div>
            <a className="text-zinc-800 text-2xl" href="#">
              <IoHeartSharp></IoHeartSharp>
            </a>
            <a className="text-zinc-800 text-2xl" href="#">
              <HiMiniShoppingBag></HiMiniShoppingBag>
            </a>

            {/* Hamburger */}
            <a
              onClick={toggleMenu}
              className="text-3xl md:hidden text-zinc-800 "
              href="#"
            >
              {showmenu ? (
                <MdOutlineRestaurantMenu></MdOutlineRestaurantMenu>
              ) : (
                <IoMenu></IoMenu>
              )}
            </a>
          </div>

          {/* Mobile Menu */}
          <ul
            className={`flex flex-col gap-y-12 bg-orange-500/20 backdrop-blur-xl
                    rounded-xl p-10 md:hidden sm:hidden top-30 gap-x-15
                     text-md items-center absolute -left-full transform-translate-x-1/2
                    transition-all duration-300 ${showmenu ? "left-1/2" : ""}`}
          >
            <li>
              <a
                className="font-semibold text-orange-500 tracking-wider"
                href="#"
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
                href="#"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
                href="#"
              >
                Process
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
                href="#"
              >
                Contact Us
              </a>
            </li>
            <li className="flex md:hidden rounded-full border-orange-500/30 backdrop:blur-lg  border-3 px-3 py-2 ">
              <input
                className="focus:outline-none flex-1 h-[5vh] "
                type="text"
                name="text"
                id="text"
                placeholder="Search... "
              />
              <button className="bg-gradient-to-b from-orange-400 to-orange-500 bg-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full ">
                <IoSearch></IoSearch>
              </button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
