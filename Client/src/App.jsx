import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './components/ProductDetail';
import AdminDashboard from './pages/AdminDashboard';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';


function App() {

  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {

    const handleSessionExpired = () => {
      setSessionExpired(true);
    };

    window.addEventListener(
      'session-expired',
      handleSessionExpired
    );

    return () => {
      window.removeEventListener(
        'session-expired',
        handleSessionExpired
      );
    };

  }, []);
  return (
    <div className='min-h-screen w-full bg-gray-100'>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin' element={<AdminDashboard />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/order-success' element={<OrderSuccess />} />
        <Route path='/orders' element={<Orders />} />
      </Routes>

      {sessionExpired && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white border-4 border-black rounded-xl p-8 max-w-md w-full">

            <h2 className="text-2xl font-black mb-4">
              Session Expired
            </h2>

            <p className="mb-6">
              Your session has expired. Please login again.
            </p>

            <button
              onClick={() => {
                localStorage.removeItem('token');
                window.location.href = '/login';
              }}
              className="w-full bg-red-500 text-white py-3 rounded-lg font-black cursor-pointer"
            >
              Login Again
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;