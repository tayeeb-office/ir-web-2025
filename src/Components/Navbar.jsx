import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {

    const links =
    <>
    <li>
        <NavLink to={'/'}  className='hover:text-[#A71C07] active:text-[#A71C07] font-semibold'>About us</NavLink>
    </li>
    <li>
        <NavLink className='hover:text-[#A71C07] active:text-[#A71C07] font-semibold'>Get Involved</NavLink>
    </li>
    <li>
        <NavLink className='hover:text-[#A71C07] active:text-[#A71C07] font-semibold'>IR Gallery</NavLink>
    </li>
    </>
  return (
    <div className="my-[10px] md:w-6xl mx-auto navbar bg-base-100 ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <NavLink>
            <div className="flex justify-center items-center">
                <img className="w-[60px] h-[60px] pt-[5px] ml-[5px]" src="/src/assets/logo.png" alt="logo" />
                <p className="text-[18px] md:text-2xl font-bold ml-[5px]">Infinite Revolution</p>
            </div>
        </NavLink>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>
      <div className="navbar-end">
        <NavLink to={'/login'} className='btn bg-[#A71C07] text-white hover:text-[#A71C07] hover:bg-[#ffffff] hover:border-2 border-[#A71C07]'>IR Workplace</NavLink>
      </div>
    </div>
  );
};

export default Navbar;
