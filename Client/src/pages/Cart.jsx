import { useEffect, useState } from 'react';
import API from '../api/api';

function Cart() {
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    try {
      const res = await API.get('/cart/fetch-cart');
      setCart(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div className='p-10'>
      <h1 className='text-4xl font-bold mb-8'>Cart</h1>

      <div className='space-y-6'>
        {cart.map((item) => (
          <div
            key={item._id}
            className='bg-white rounded-xl shadow-md p-6 flex justify-between items-center'
          >
            <div>
              <h2 className='text-2xl font-bold'>{item.title}</h2>

              <p className='text-gray-600 mt-2'>
                Quantity: {item.quantity}
              </p>
            </div>

            <h3 className='text-xl font-bold text-green-600'>
              Rp {item.price}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cart;