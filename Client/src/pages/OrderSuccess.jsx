import { Link } from 'react-router-dom';

const OrderSuccess = () => (
  <div className="flex items-center justify-center min-h-[80vh] px-4">
    <div className="bg-white border-4 border-black rounded-2xl p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-md w-full text-center">
      <div className="text-6xl mb-6">✓</div>
      <h1 className="text-3xl font-black uppercase tracking-tighter mb-4">Order Placed!</h1>
      <p className="text-gray-600 font-medium mb-8">Thank you for shopping with EZStore!</p>
      <div className="flex flex-col gap-4">
        <Link to="/products" className="w-full bg-black text-white py-4 border-4 border-black rounded-xl text-sm font-black uppercase tracking-widest text-center shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
          Continue Shopping
        </Link>
      </div>
    </div>
  </div>
);

export default OrderSuccess;
