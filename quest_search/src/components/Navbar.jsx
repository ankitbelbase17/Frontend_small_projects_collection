import React from 'react';
import {NavLink} from "react-router-dom"
import Search from './Search';

const Navbar = ({darkTheme,setDarkTheme}) => {
  return (
    <div className ="p-5 pb-0 flex flex-wrap sm:justify-between justify-center items-center border-b dark:border-gray-700 border-gray-200">
      <div className = "flex justify-between items-center w-screen ">
        <NavLink to="/">
          <p className="bg-blue-500 text-white font-bold py-1 px-2 rounded ">Quest 🔎 </p>
        </NavLink>
        
          <button type="button" onClick={() =>setDarkTheme(!darkTheme)} className="text-xl dark:bg-gray-50 dark:text-gray-900 bg-white border rounded-full px-2 py-1 hover:shadow-lg">
            {darkTheme ? 'Light 💡' : 'Dark 🌙'}
          </button>

          <div>
            <Search/>
          </div>
        

      </div>
    </div>
  )
}

export default Navbar