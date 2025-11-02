import React from "react";
import { NavLink } from "react-router";

const Login = () => {
  return (
    <div className="py-[100px] ">
      <fieldset className="mx-auto fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">

        <label className="label">Email</label>
        <input type="email" className="input" placeholder="Email" />

        <label className="label">Password</label>
        <input type="password" className="input" placeholder="Password" />

        <NavLink to={'/login'} className='mt-[10px] btn bg-[#A71C07] text-white hover:text-[#A71C07] hover:bg-[#ffffff] hover:border-2 border-[#A71C07]'>Login IR Workplace</NavLink>
      </fieldset>
    </div>
  );
};

export default Login;
