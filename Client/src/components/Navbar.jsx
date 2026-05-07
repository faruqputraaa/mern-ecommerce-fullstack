import { Link } from 'react-router-dom';

const Navbar = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Cart', path: '/cart' },
  ];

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
          
          {/* LOGIN BUTTON */}
          <Link
            to="/login"
            className="
              flex items-center justify-center
              
            py-10
              min-w-37.5
              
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
        </div>
      </div>
    </nav>
  );
};

export default Navbar;