import React from 'react';
import { NavLink } from 'react-router-dom';

const Nav = () => {
  return (
    <nav className="bg-amber-100 p-4 shadow-lg sticky top-0 z-50 rounded-2xl">
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10 text-white font-semibold text-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-1 rounded-md transition-colors duration-200 ${
              isActive ? "bg-white text-purple-700 underline underline-offset-4" : "hover:bg-white hover:text-purple-700"
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/pastes"
          className={({ isActive }) =>
            `px-3 py-1 rounded-md transition-colors duration-200 ${
              isActive ? "bg-white text-purple-700 underline underline-offset-4 rounded-2xl" : "hover:bg-white hover:text-purple-700"
            }`
          }
        >
          Pastes
        </NavLink>
      </div>
    </nav>
  );
};

export default Nav;
