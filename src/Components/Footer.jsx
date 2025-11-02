import React from "react";
import logo from "../assets/transLogo.png";
import { AiFillInstagram } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa";
import { NavLink } from "react-router";
import { IoMail } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";

const Footer = () => {
  return (
    <div>
      <footer className="bg-black text-white">
        <div className="md:max-w-[1440px] md:mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-80 p-10">
          <div className="space-y-3">
            <NavLink to="/" className="flex items-center text-xl">
              <img className="h-[60px]" src={logo} alt="logo" />
              <span className="ml-[5px] font-bold">Infinite Revolution</span>
            </NavLink>
            <p className="text-gray-300 text-sm">
              Infinite Revolution stands for hope, unity, and humanity. We work
              hand in hand with communities to bring relief, opportunity, and
              empowerment where it’s needed most. Together, we turn compassion
              into lasting impact.
            </p>
          </div>

          <div className="flex flex-col">
            <h6 className="text-[18px] font-semibold mb-3">Contact Us</h6>

            <div className="flex items-center mb-3">
              <div className="bg-white text-[#001931] rounded-full p-[7px] w-[30px] h-[30px] flex justify-center items-center">
                <IoMail />
              </div>
              <p className="ml-[7px]">infiniterevolution2021@gmail.com</p>
            </div>

            <div className="flex items-center mb-4">
              <div className="bg-white text-[#001931] rounded-full p-[7px] w-[30px] h-[30px] flex justify-center items-center">
                <FaLocationDot />
              </div>
              <p className="ml-[5px]">Dhaka, Bangladesh</p>
            </div>

            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/infiniterevolution2021"
                className="bg-white hover:bg-[#A71C07] hover:text-white text-[#001931] rounded-full p-[7px] w-[30px] h-[30px] flex justify-center items-center"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com/infinite_revolution2021/?utm_source=ig_web_button_share_sheet"
                className="bg-white hover:bg-[#A71C07] hover:text-white text-[#001931] rounded-full p-[7px] w-[30px] h-[30px] flex justify-center items-center"
              >
                <AiFillInstagram />
              </a>
            </div>
          </div>
        </div>

        <footer className="footer footer-center bg-black text-white border-t border-gray-600 mt-5">
          <aside>
            <p className="p-5">Copyright © 2021 - All rights reserved</p>
          </aside>
        </footer>
      </footer>
    </div>
  );
};

export default Footer;
