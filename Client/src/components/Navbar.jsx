import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Cart', path: '/cart' },
    { name: 'Orders', path: '/orders' },
  ];

  const usertype = localStorage.getItem('usertype');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    navigate('/login');
    window.location.reload();
  };

  const closeMobile = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-4 border-black">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 h-20 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="block">
          <h1 className="text-3xl font-black tracking-tighter italic">
            EZ<span className="text-blue-600">STORE</span>
          </h1>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-4 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="
                flex items-center justify-center
                px-4 py-2
                border-2 border-black
                rounded-xl
                text-sm font-bold uppercase
                bg-white text-black
                transition-all duration-200
                hover:bg-gray-100
              "
            >
              {link.name}
            </Link>
          ))}
          {token && localStorage.getItem('usertype') === 'admin' && (
            <Link
              to="/admin"
              className="
                flex items-center justify-center
                px-4 py-2
                border-2 border-black
                rounded-xl
                text-sm font-bold uppercase
                bg-yellow-300 text-black
                transition-all duration-200
                hover:bg-yellow-400
              "
            >
              Admin
            </Link>
          )}


          {token ? (
            <>
              <span className="text-sm font-black uppercase tracking-wider">
                Hi, {username}
              </span>
              <button
                onClick={handleLogout}
                className="
                  px-5 py-2
                  bg-red-500 text-white
                  border-2 border-black
                  rounded-full
                  text-sm font-black uppercase tracking-widest
                  transition-all duration-300
                  hover:bg-red-600
                  cursor-pointer
                "
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/register"
                className="
                  px-5 py-2
                  bg-white text-black
                  border-2 border-black
                  rounded-full
                  text-sm font-black uppercase tracking-widest
                  transition-all duration-300
                  hover:bg-gray-100
                "
              >
                Register
              </Link>
              <Link
                to="/login"
                className="
                  px-5 py-2
                  bg-black text-white
                  border-2 border-black
                  rounded-full
                  text-sm font-black uppercase tracking-widest
                  transition-all duration-300
                  hover:bg-white hover:text-black
                "
              >
                Login
              </Link>
            </>
          )}
        </div>

        {/* HAMBURGER BUTTON (MOBILE) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 border-2 border-black rounded-lg cursor-pointer"
        >
          <span className={`block w-5 h-0.5 bg-black transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-black my-1 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-black transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 border-t-2 border-black ${isOpen ? 'max-h-screen py-6' : 'max-h-0 py-0'}`}>
        <div className="flex flex-col items-center gap-4 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeMobile}
              className="
                w-full text-center
                px-4 py-3
                border-2 border-black
                rounded-xl
                text-sm font-bold uppercase
                bg-white text-black
                transition-all duration-200
                hover:bg-gray-100
              "
            >
              {link.name}
            </Link>
          ))}
          {token && localStorage.getItem('usertype') === 'admin' && (
          <Link
            to="/admin"
            className="
              flex items-center justify-center
              w-full text-center
              px-4 py-3
              border-2 border-black
              rounded-xl
              text-sm font-bold uppercase
              bg-yellow-300 text-black
              transition-all duration-200
              hover:bg-yellow-400
            "
          >
            Admin
          </Link>
        )}


          {token ? (
            <>
              <span className="text-sm font-black uppercase tracking-wider">
                Hi, {username}
              </span>
              <button
                onClick={() => { closeMobile(); handleLogout(); }}
                className="
                  w-full
                  px-5 py-3
                  bg-red-500 text-white
                  border-2 border-black
                  rounded-full
                  text-sm font-black uppercase tracking-widest
                  transition-all duration-300
                  hover:bg-red-600
                  cursor-pointer
                "
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/register"
                onClick={closeMobile}
                className="
                  w-full text-center
                  px-5 py-3
                  bg-white text-black
                  border-2 border-black
                  rounded-full
                  text-sm font-black uppercase tracking-widest
                  transition-all duration-300
                  hover:bg-gray-100
                "
              >
                Register
              </Link>
              <Link
                to="/login"
                onClick={closeMobile}
                className="
                  w-full text-center
                  px-5 py-3
                  bg-black text-white
                  border-2 border-black
                  rounded-full
                  text-sm font-black uppercase tracking-widest
                  transition-all duration-300
                  hover:bg-white hover:text-black
                "
              >
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
