import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { FaHeartCircleBolt } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-zinc-100 py-20 mx-auto">
      <div className="max-w0-[1400px] px-10 mx-auto flex flex-wrap gap-y-12 mr-10">
        <div className="flex-1 basis-[300px] ">
          <a className="font-bold text-3xl" href="#">
            Gr<span className="text-orange-500 uppercase">O</span>cify
          </a>

          <p className="text-zinc-600 mt-6 max-w-[350px]">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <p className="text-zinc-600 mt-6 ">2025 &copy; All Right Reserved</p>
        </div>
        <ul className="flex-1">
          <li>
            <h5 className="font-bold text-2xl text-zinc-800">Company</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500 ">
              About
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500 ">
              FAQ'S
            </a>
          </li>
        </ul>
        <ul className="flex-1">
          <li>
            <h5 className="font-bold text-2xl text-zinc-800">Support</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500 ">
              Support center
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500 ">
              Feedback
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500 ">
              Contact us
            </a>
          </li>
        </ul>
        <ul>
          <li>
            <h5 className="font-bold text-2xl text-zinc-800">Stay Connected</h5>
          </li>
          <p className="mt-6 text-zinc-600">
            Questions or Feedback? <br />
            we'd love to hear from you.
          </p>
          <div className="flex mt-10 mb-10">
            <input
              type="email"
              placeholder="Email address"
              name="email"
              id="email"
              autoComplete="off"
              className="border-none flex-1 h-[6vh] pl-4 focus:outline-none bg-white rounded-lg"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl cursor-pointer">
              <IoIosArrowForward />
            </button>
          </div>
        </ul>
      </div>

      <hr className="text-zinc-600" />

      <div className="flex justify-center items-center -mb-10 ">
        <p className="text-zinc-600 my-auto mr-4">
          Built with a wild heart & unstoppable code
        </p>

        <button className="flex items-center text-xl text-zinc-600">
          <FaHeartCircleBolt />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
