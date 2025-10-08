import { useState, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiSearch,
  FiPlusCircle,
  FiLogIn,
  FiLogOut,
  FiUser,
  FiHeart,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FcAbout } from "react-icons/fc";
import { LuContact } from "react-icons/lu";
import { AuthContext } from "../providers/AuthProvider";
import ThemeToggle from "./Theme/ThemeToggle";


const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logOut();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
      isActive
        ? "text-white bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-500/30 transform scale-105"
        : "text-gray-700 dark:text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:shadow-md"
    }`;

  return (
    <div className="sticky top-0 z-50 backdrop-blur-lg bg-white/90 dark:bg-gray-900/90 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="flex items-center gap-3 group"
              onClick={() => setMenuOpen(false)}
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-all duration-300 group-hover:scale-105">
                <span className="text-white font-bold text-xl">AT</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  ArtifactTracker
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
                  Preserve Your Heritage
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <NavLink to="/" className={navLinkClass}>
              <FiHome className="text-lg" /> 
              <span>Home</span>
            </NavLink>
            <NavLink to="/all-artifacts" className={navLinkClass}>
              <FiSearch className="text-lg" /> 
              <span>All Artifacts</span>
            </NavLink>
            {user && (
              <NavLink to="/add-artifact" className={navLinkClass}>
                <FiPlusCircle className="text-lg" /> 
                <span>Add Artifact</span>
              </NavLink>
            )}
            <NavLink to="/about" className={navLinkClass}>
              <FcAbout className="text-lg" /> 
              <span>About</span>
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              <LuContact className="text-lg" /> 
              <span>Contact</span>
            </NavLink>
          </div>

          {/* User Section */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <ThemeToggle></ThemeToggle>
            </div>

            {!user ? (
              <Link 
                to="/login" 
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
              >
                <FiLogIn className="text-lg" /> 
                <span>Login</span>
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                {/* Quick Action Buttons */}
                <div className="hidden md:flex items-center gap-2">
                  <button 
                    onClick={() => navigate("/my-artifacts")}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-800 transition-colors duration-200"
                  >
                    <FiUser size={18} />
                  </button>
                  <button 
                    onClick={() => navigate("/like-artifacts")}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-800 transition-colors duration-200"
                  >
                    <FiHeart size={18} />
                  </button>
                </div>
                
                {/* User Avatar & Dropdown */}
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="flex items-center gap-2 p-1 rounded-2xl hover:bg-purple-50 dark:hover:bg-gray-800 transition-colors duration-200 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-purple-500 ring-offset-2 ring-offset-white dark:ring-offset-gray-900">
                      <img
                        src={user?.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                        alt="User Avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="hidden md:block font-medium text-gray-700 dark:text-gray-300 max-w-32 truncate">
                      {user?.displayName || "User"}
                    </span>
                  </div>
                  
                  <ul className="dropdown-content menu p-3 mt-2 shadow-2xl bg-white dark:bg-gray-800 backdrop-blur-lg rounded-2xl w-60 border border-gray-200 dark:border-gray-700 z-[100]">
                    <li className="px-3 py-2 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                          <span className="text-white font-bold">
                            {user?.displayName?.charAt(0) || "U"}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-800 dark:text-white">
                            {user?.displayName || "User"}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {user?.email || "User Account"}
                          </span>
                        </div>
                      </div>
                    </li>
                    
                    <li className="mt-2">
                      <button 
                        onClick={() => navigate("/my-artifacts")}
                        className="flex items-center gap-3 p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-700 transition-all w-full text-left"
                      >
                        <FiUser size={18} /> 
                        <span>My Artifacts</span>
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => navigate("/like-artifacts")}
                        className="flex items-center gap-3 p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-700 transition-all w-full text-left"
                      >
                        <FiHeart size={18} /> 
                        <span>Liked Artifacts</span>
                      </button>
                    </li>
                    
                    <li className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                      <button 
                        onClick={handleLogout}
                        className="flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all w-full text-left"
                      >
                        <FiLogOut size={18} /> 
                        <span>Logout</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            )}
            
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-purple-100 dark:hover:bg-gray-700 transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg">
            <div className="flex flex-col space-y-2">
              <NavLink 
                to="/" 
                onClick={() => setMenuOpen(false)}
                className={navLinkClass}
              >
                <FiHome size={18} /> 
                <span>Home</span>
              </NavLink>
              <NavLink 
                to="/all-artifacts" 
                onClick={() => setMenuOpen(false)}
                className={navLinkClass}
              >
                <FiSearch size={18} /> 
                <span>All Artifacts</span>
              </NavLink>
              {user && (
                <NavLink 
                  to="/add-artifact" 
                  onClick={() => setMenuOpen(false)}
                  className={navLinkClass}
                >
                  <FiPlusCircle size={18} /> 
                  <span>Add Artifact</span>
                </NavLink>
              )}
              <NavLink 
                to="/about" 
                onClick={() => setMenuOpen(false)}
                className={navLinkClass}
              >
                <FcAbout size={18} /> 
                <span>About</span>
              </NavLink>
              <NavLink 
                to="/contact" 
                onClick={() => setMenuOpen(false)}
                className={navLinkClass}
              >
                <LuContact size={18} /> 
                <span>Contact</span>
              </NavLink>
              
              {user && (
                <>
                  <div className="h-px bg-gray-200 dark:bg-gray-700 my-2"></div>
                  <button 
                    onClick={() => {
                      navigate("/my-artifacts");
                      setMenuOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-800 transition-all w-full text-left"
                  >
                    <FiUser size={18} /> 
                    <span>My Artifacts</span>
                  </button>
                  <button 
                    onClick={() => {
                      navigate("/like-artifacts");
                      setMenuOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-800 transition-all w-full text-left"
                  >
                    <FiHeart size={18} /> 
                    <span>Liked Artifacts</span>
                  </button>
                </>
              )}
              
              <div className="pt-2 mt-2 border-t border-gray-200 dark:border-gray-700">
                <div className="px-4">
                  <Theme />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;