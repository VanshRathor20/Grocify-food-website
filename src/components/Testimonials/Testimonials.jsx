import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Heading from "../Heading/Heading";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { FaStar } from "react-icons/fa6";
import custOne from "../../assets/customer1.jpg";
import custTwo from "../../assets/customer2.jpg";
import custThree from "../../assets/customer3.jpg";
import custFour from "../../assets/customer4.jpg";
import custFive from "../../assets/customer5.jpg";

const Testimonials = () => {
  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        {/* Heading */}
        <Heading highlight="Customers" content="Saying" />

        {/* right side Buttons */}
        <div className="flex justify-end mt-5 py-5 gap-x-3 ">
          <button className="custom-prev  cursor-pointer text-zinc-800 text-2xl bg-zinc-200 flex justify-center items-center h-11 w-11 rounded-lg hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white">
            <IoIosArrowBack />
          </button>
          <button className="custom-next cursor-pointer text-2xl bg-zinc-200 flex justify-center items-center h-11 w-11 rounded-lg  text-zinc-800  hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white">
            <IoIosArrowForward />
          </button>
        </div>

        {/* review  */}
        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((i) => {
            return (
              <SwiperSlide>
                <div className="bg-zinc-100 rounded-xl p-8">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 outline-orange-500 outline-2 outline-offset-4 overflow-hidden rounded-full flex justify-center items-center">
                      <img
                        className="rounded-full w-full h-full "
                        src={i.customer}
                        alt="img"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{i.name}</h3>
                      <h4 className="font-semibold">{i.prof}</h4>
                      <span className="flex text-[#FFD700] mt-3 gap-1 text-xl">
                        {Array.from({ length: i.rating }, (_, index) => {
                          return <FaStar key={index} />;
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 min-h-[15vh]">
                    <p className="text-zinc-600">{i.para} </p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;

const review = [
  {
    id: 1,
    customer: custOne,
    name: "Yash",
    prof: "Software Developer ",
    rating: 5,
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam sit aliquid iure neque porro nobis alias impedit sed vero eius corporis accusamus, libero provident cum nam corrupti",
  },
  {
    id: 2,
    customer: custTwo,
    name: "Vansh",
    prof: "Software Developer ",
    rating: 4,
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam sit aliquid iure neque porro nobis alias impedit sed vero eius corporis accusamus, libero provident cum nam corrupti",
  },
  {
    id: 3,
    customer: custThree,
    name: "Tannu",
    prof: "Bowler",
    rating: 3,
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam sit aliquid iure neque porro nobis alias impedit sed vero eius corporis accusamus, libero provident cum nam corrupti",
  },
  {
    id: 4,
    customer: custFour,
    name: "Shivansh",
    prof: "IPS Officer ",
    rating: 4,
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam sit aliquid iure neque porro nobis alias impedit sed vero eius corporis accusamus, libero provident cum nam corrupti",
  },
  {
    id: 5,
    customer: custFive,
    name: "Vihan",
    prof: "Badmosh",
    rating: 4,
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam sit aliquid iure neque porro nobis alias impedit sed vero eius corporis accusamus, libero provident cum nam corrupti",
  },
];
