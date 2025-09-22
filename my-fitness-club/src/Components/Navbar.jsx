import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // Mock user state
  const user = {
    isAuthenticated: true,
    profileImage: 'https://via.placeholder.com/40', // Replace with actual image URL
    firstName: 'John',
    lastName: 'Doe',
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/'); // Redirect to login page after logout
  };

  return (
    <nav className="bg-gray-800 p-4">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-white text-xl">Flowbite</Link>

        {/* Mobile Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <img
            src="../Image/backgroundimage.jpg"
            alt="Menu Icon"
            className="w-5 h-5"
          />
        </button>

        {/* Navigation Links */}
        <div className={`md:flex ${isMenuOpen ? 'block' : 'hidden'} flex-1 justify-center space-x-4`}>
          <Link to="/Home" className="text-white">Home</Link>
          <Link to="/trainers" className="text-white">Trainers</Link>
          <Link to="/servicesed" className="text-white">Servicesed</Link>
          <Link to="/aboutus" className="text-white">About Us</Link>
        </div>

        {/* User Profile or Login Button */}
        <div className="ml-auto flex items-center relative">
          {user.isAuthenticated ? (
            <div>
              <button onClick={toggleDropdown}>
                <img
                  src={user.profileImage}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-46 bg-white text-black rounded-lg shadow-md z-10">
                  <ul>
                    <li>
                      <Link
                        to="/myprofile"
                        className="block px-4 py-2 text-sm hover:bg-gray-200"
                      >
                        My Profile
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={logout}
                        className="block px-4 py-2 text-sm w-full text-left hover:bg-gray-200"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/signup"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none
               focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
