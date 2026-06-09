import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

const getDiscountedPrice = (price, discount) => price - (price * discount) / 100;

const STATUS_COLORS = {
  'order placed': 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const Orders = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const token = localStorage.getItem('token');

  if (!token) {
    navigate('/login');
    return;
  }

  API.get('/orders/fetch-user-orders')
    .then(({ data }) => setOrders(data))
    .catch((err) => {
      console.log(err);

      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    })
    .finally(() => setLoading(false));
}, [navigate]);

  const handleCancel = async (id) => {
    if (!confirm('Cancel this order?')) return;
    try {
      await API.post('/orders/cancel-order', { id });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, orderStatus: 'cancelled' } : o));
    } catch {
      alert('Failed to cancel order.');
    }
  };

  if (loading) return <div className="flex justify-center items-center h-[80vh]"><h1 className="text-3xl font-bold">Loading...</h1></div>;


if (!token) {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <h1 className="text-4xl font-black uppercase tracking-tighter">
        Please Login First
      </h1>
    </div>
  );
}
  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">No Orders Yet</h1>
        <p className="mt-4 text-gray-600 text-lg">Start shopping to see your orders here!</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-10">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-8">My Orders</h1>

      <div className="space-y-6">
        {orders.map(({ _id, mainImg, title, size, quantity, price, discount, orderDate, orderStatus, address, paymentMethod }) => (
          <div key={_id} className="bg-white border-4 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col sm:flex-row gap-5">
              <div className="w-full sm:w-28 h-28 bg-gray-100 border-2 border-black rounded-xl overflow-hidden flex-shrink-0">
                <img src={mainImg} alt={title} className="w-full h-full object-contain p-2" />
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-black uppercase tracking-tighter">{title}</h2>
                  <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase border-2 border-black ${STATUS_COLORS[orderStatus] || 'bg-gray-100 text-gray-700'}`}>
                    {orderStatus}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600 font-medium">
                  <span>Size: {size}</span>
                  <span>Qty: {quantity}</span>
                  <span>Payment: {paymentMethod}</span>
                  <span>Date: {orderDate}</span>
                </div>

                <p className="text-sm text-gray-500">{address}</p>

                <div className="flex items-center justify-between pt-2">
                  <h3 className="text-2xl font-black">
                    Rp {(getDiscountedPrice(price, discount) * quantity).toLocaleString()}
                  </h3>

                  {!['cancelled', 'delivered'].includes(orderStatus) && (
                    <button
                      onClick={() => handleCancel(_id)}
                      className="bg-red-500 text-white px-4 py-2 border-2 border-black rounded-lg text-xs font-black uppercase hover:bg-red-600 active:scale-95 cursor-pointer transition-all"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
