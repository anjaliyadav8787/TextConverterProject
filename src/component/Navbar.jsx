import React, { useState } from 'react';

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add('bg-black', 'text-white');
      document.body.classList.remove('bg-white', 'text-black');
    } else {
      document.body.classList.add('bg-white', 'text-black');
      document.body.classList.remove('bg-black', 'text-white');
    }
  };

  return (
    <nav className={`w-full p-4 flex justify-between items-center ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
      <div className={`font-bold text-xl ${darkMode ? 'text-white' : 'text-black'}`}>ConvertText</div> 
      <div className="flex items-center space-x-4">
        <button className={`px-4 py-2 rounded ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-black'} hover:opacity-80 transition`}>
          Home
        </button>
        {/* <button className={`px-4 py-2 rounded ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-black'} hover:opacity-80 transition`}>
          About Us
        </button> */}
        <div className="flex items-center space-x-2">
          <label className="text-sm">{darkMode ? 'Dark Mode' : 'Light Mode'}</label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={toggleDarkMode}
            className="w-5 h-5"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
