import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

const PAYMENT_METHODS = ['COD', 'Bank Transfer', 'E-Wallet'];

const getDiscountedPrice = (price, discount) => price - (price * discount) / 100;

const Checkout = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', address: '', pincode: '', paymentMethod: '' });

  useEffect(() => {
    if (!userId) return navigate('/login');
    API.get(`/cart/fetch-cart?userId=${userId}`)
      .then(({ data }) => data.length ? setCart(data) : navigate('/cart'))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, []);

  const total = useMemo(() =>
    cart.reduce((sum, { price, discount, quantity }) =>
      sum + getDiscountedPrice(price, discount) * quantity, 0
    ), [cart]);

  const handleChange = ({ target: { name, value } }) => setForm(f => ({ ...f, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      await API.post('/orders/place-cart-order', {
        userId, ...form, orderDate: new Date().toISOString().split('T')[0]
      });
      navigate('/order-success');
    } catch {
      alert('Failed to place order.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-[80vh]"><h1 className="text-3xl font-bold">Loading...</h1></div>;

  return (
    <div className="max-w-6xl mx-auto p-6 sm:p-10">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* FORM */}
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-black uppercase tracking-tighter mb-6">Shipping Details</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { name: 'name', type: 'text', placeholder: 'Full Name' },
              { name: 'mobile', type: 'tel', placeholder: 'Mobile Number' },
              { name: 'pincode', type: 'text', placeholder: 'Pincode / Zip Code' },
            ].map(({ name, type, placeholder }) => (
              <input
                key={name}
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required
                placeholder={placeholder}
                className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            ))}

            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              required
              placeholder="Full Address"
              rows={3}
              className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
            />

            <div>
              <h3 className="text-sm font-black uppercase tracking-wider mb-3">Payment Method</h3>
              <div className="flex flex-wrap gap-3">
                {PAYMENT_METHODS.map(method => (
                  <label
                    key={method}
                    className={`flex items-center gap-2 px-4 py-3 border-3 rounded-xl font-bold text-sm uppercase cursor-pointer transition-all ${form.paymentMethod === method ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-black bg-white hover:bg-gray-50'}`}
                  >
                    <input type="radio" name="paymentMethod" value={method} checked={form.paymentMethod === method} onChange={handleChange} required className="accent-blue-600" />
                    {method}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitLoading}
              className="w-full bg-black text-white py-4 border-4 border-black rounded-xl text-sm font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 active:scale-95 disabled:opacity-50 cursor-pointer transition-all"
            >
              {submitLoading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] h-fit">
          <h2 className="text-2xl font-black uppercase tracking-tighter mb-6">Order Summary</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cart.map(({ _id, mainImg, title, size, quantity, price, discount }) => (
              <div key={_id} className="flex gap-4 items-center border-b-2 border-gray-200 pb-4">
                <div className="w-16 h-16 bg-gray-100 border-2 border-black rounded-lg overflow-hidden flex-shrink-0">
                  <img src={mainImg} alt={title} className="w-full h-full object-contain p-1" />
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-sm uppercase tracking-tighter">{title}</h3>
                  <p className="text-xs text-gray-500">Size: {size} • Qty: {quantity}</p>
                </div>
                <span className="font-black text-sm">Rp {(getDiscountedPrice(price, discount) * quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t-3 border-black flex justify-between items-center">
            <h3 className="text-xl font-black uppercase">Total</h3>
            <h3 className="text-2xl font-black text-blue-600">Rp {total.toLocaleString()}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
