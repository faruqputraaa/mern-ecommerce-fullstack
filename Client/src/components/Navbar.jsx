import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Cart', path: '/cart' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-4 border-black h-24 flex justify-center items-center">
      <div className="w-full max-w-7xl px-10 flex justify-between items-center">
        
        {/* LOGO */}
        <Link to="/" className="block">
          <h1 className="text-3xl font-black tracking-tighter italic">
            EZ<span className="text-blue-600">STORE</span>
          </h1>
        </Link>

        {/* MENU */}
        <div className="flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="
                flex items-center justify-center
                min-w-24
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

          {token ? (
            <>
              <span className="text-sm font-black uppercase tracking-wider">
                Hi, {username}
              </span>

              <button
                onClick={handleLogout}
                className="
                  flex items-center justify-center
                  py-3
                  min-w-30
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
                  flex items-center justify-center
                  py-3
                  min-w-30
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
                  flex items-center justify-center
                  py-3
                  min-w-30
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
