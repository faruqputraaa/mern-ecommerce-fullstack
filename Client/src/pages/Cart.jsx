import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem('userId');
  console.log("LOCALSTORAGE USER ID:", userId);
  const fetchCart = async () => {
    try {
      const res = await API.get('/cart/fetch-cart');      
      setCart(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchCart();
    } else {
      setLoading(false);
    }
  }, []);

  const handleIncrease = async (id) => {
    try {
      await API.put('/cart/add-cart-quantity', { id });
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDecrease = async (id) => {
    try {
      await API.put('/cart/decrease-cart-quantity', { id });
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await API.put('/cart/remove-item', { id });
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const getDiscountedPrice = (price, discount) => {
    return price - (price * discount) / 100;
  };

  const totalPrice = cart.reduce((sum, item) => {
    return sum + getDiscountedPrice(item.price, item.discount) * item.quantity;
  }, 0);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">Please Login First</h1>
        <p className="mt-4 text-gray-600 text-lg">Login to see your cart.</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">Your Cart is Empty</h1>
        <p className="mt-4 text-gray-600 text-lg">Go add some products!</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-10">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-8">Your Cart</h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item._id}
            className="bg-white border-4 border-black rounded-2xl p-6 flex flex-col sm:flex-row gap-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            {/* Image */}
            <div className="w-full sm:w-32 h-32 bg-gray-100 border-2 border-black rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src={item.mainImg}
                alt={item.title}
                className="w-full h-full object-contain p-2"
              />
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-black uppercase tracking-tighter">{item.title}</h2>
                <p className="text-gray-500 text-sm font-medium mt-1 line-clamp-1">{item.description}</p>
              </div>

              <div className="flex items-center justify-between mt-4">
                {/* Quantity Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleDecrease(item._id)}
                    className="w-10 h-10 bg-gray-200 border-2 border-black rounded-lg font-black text-lg flex items-center justify-center hover:bg-gray-300 active:scale-95 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-lg font-black w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => handleIncrease(item._id)}
                    className="w-10 h-10 bg-gray-200 border-2 border-black rounded-lg font-black text-lg flex items-center justify-center hover:bg-gray-300 active:scale-95 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <h3 className="text-xl font-black">
                  Rp {(getDiscountedPrice(item.price, item.discount) * item.quantity).toLocaleString()}
                </h3>
              </div>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => handleRemove(item._id)}
              className="self-start sm:self-center bg-red-500 text-white px-4 py-2 border-2 border-black rounded-lg text-xs font-black uppercase hover:bg-red-600 active:scale-95 cursor-pointer"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Total + Checkout */}
      <div className="mt-8 bg-white border-4 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black uppercase tracking-tighter">Total</h2>
          <h2 className="text-3xl font-black text-blue-600">Rp {totalPrice.toLocaleString()}</h2>
        </div>
        <Link to="/checkout" className="block w-full bg-blue-600 text-white py-4 border-4 border-black rounded-xl text-sm font-black uppercase tracking-widest text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 active:scale-95 transition-all">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}

export default Cart;
