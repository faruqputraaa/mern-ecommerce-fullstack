import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add Product Form
  const [productForm, setProductForm] = useState({
    title: '',
    description: '',
    category: '',
    gender: '',
    price: '',
    discount: '',
    sizes: '',
  });
  const [mainImg, setMainImg] = useState(null);
  const [carousel, setCarousel] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, orderRes, userRes] = await Promise.all([
        API.get('/products/fetch-products'),
        API.get('/orders/fetch-orders'),
        API.get('/users/fetch-users'),
      ]);
      setProducts(prodRes.data);
      setOrders(orderRes.data);
      setUsers(userRes.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProductFormChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('title', productForm.title);
    formData.append('description', productForm.description);
    formData.append('category', productForm.category);
    formData.append('gender', productForm.gender);
    formData.append('price', productForm.price);
    formData.append('discount', productForm.discount);
    formData.append('sizes', productForm.sizes);

    if (mainImg) formData.append('mainImg', mainImg);
    if (carousel) {
      for (let i = 0; i < carousel.length; i++) {
        formData.append('carousel', carousel[i]);
      }
    }

    try {
      await API.post('/products/add-product', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Product added successfully!');
      setProductForm({ title: '', description: '', category: '', gender: '', price: '', discount: '', sizes: '' });
      setMainImg(null);
      setCarousel(null);
      fetchData();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add product');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (id, updateStatus) => {
    try {
      await API.put('/orders/update-order-status', { id, updateStatus });
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  const tabs = [
    { key: 'products', label: 'Products' },
    { key: 'addProduct', label: 'Add Product' },
    { key: 'orders', label: 'Orders' },
    { key: 'users', label: 'Users' },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-8">
        Admin Dashboard
      </h1>

      {/* TABS */}
      <div className="flex flex-wrap gap-3 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`
              px-5 py-3
              border-3 border-black
              rounded-xl
              text-sm font-black uppercase tracking-wider
              transition-all duration-200
              cursor-pointer
              ${activeTab === tab.key
                ? 'bg-black text-white shadow-[4px_4px_0px_0px_rgba(59,130,246,1)]'
                : 'bg-white text-black hover:bg-gray-100'}
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB: PRODUCTS LIST */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-black uppercase mb-4">
            All Products ({products.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="w-full h-40 bg-gray-100 border-2 border-black rounded-lg overflow-hidden mb-3">
                  <img
                    src={product.mainImg}
                    alt={product.title}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <h3 className="font-black text-lg uppercase tracking-tighter">{product.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="font-black text-lg">Rp {product.price?.toLocaleString()}</span>
                  {product.discount > 0 && (
                    <span className="bg-red-500 text-white text-xs font-black px-2 py-1 rounded-lg border border-black">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ADD PRODUCT */}
      {activeTab === 'addProduct' && (
        <div className="max-w-xl">
          <h2 className="text-2xl font-black uppercase mb-6">Add New Product</h2>

          {message && (
            <div className={`border-2 border-black rounded-xl p-4 mb-6 text-sm font-bold text-center ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleAddProduct} className="space-y-5">
            <input
              type="text"
              name="title"
              value={productForm.title}
              onChange={handleProductFormChange}
              required
              placeholder="Product Title"
              className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
            />

            <textarea
              name="description"
              value={productForm.description}
              onChange={handleProductFormChange}
              required
              placeholder="Description"
              rows={3}
              className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="category"
                value={productForm.category}
                onChange={handleProductFormChange}
                required
                placeholder="Category"
                className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <select
                name="gender"
                value={productForm.gender}
                onChange={handleProductFormChange}
                required
                className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">Gender</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                name="price"
                value={productForm.price}
                onChange={handleProductFormChange}
                required
                placeholder="Price"
                className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input
                type="number"
                name="discount"
                value={productForm.discount}
                onChange={handleProductFormChange}
                placeholder="Discount %"
                className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <input
              type="text"
              name="sizes"
              value={productForm.sizes}
              onChange={handleProductFormChange}
              placeholder="Sizes (comma separated: S,M,L,XL)"
              className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
            />

            <div>
              <label className="block text-sm font-black uppercase mb-2">Main Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setMainImg(e.target.files[0])}
                className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium"
              />
            </div>

            <div>
              <label className="block text-sm font-black uppercase mb-2">Carousel Images</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setCarousel(e.target.files)}
                className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={submitLoading}
              className="w-full bg-blue-600 text-white py-4 border-4 border-black rounded-xl text-sm font-black uppercase tracking-widest transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitLoading ? 'Adding...' : 'Add Product'}
            </button>
          </form>
        </div>
      )}

      {/* TAB: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-black uppercase mb-4">
            All Orders ({orders.length})
          </h2>

          {orders.length === 0 ? (
            <p className="text-gray-500 font-medium">No orders yet.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-100 border-2 border-black rounded-lg overflow-hidden">
                        <img
                          src={order.mainImg}
                          alt={order.title}
                          className="w-full h-full object-contain p-1"
                        />
                      </div>
                      <div>
                        <h3 className="font-black uppercase tracking-tighter">{order.title}</h3>
                        <p className="text-sm text-gray-500">
                          {order.name || order.userId} • Qty: {order.quantity} • Rp {order.price?.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {order.address} • {order.paymentMethod}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`
                        px-3 py-1 rounded-lg text-xs font-black uppercase border-2 border-black
                        ${order.orderStatus === 'cancelled' ? 'bg-red-100 text-red-700' :
                          order.orderStatus === 'delivered' ? 'bg-green-100 text-green-700' :
                          'bg-yellow-100 text-yellow-700'}
                      `}>
                        {order.orderStatus}
                      </span>

                      <select
                        onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                        defaultValue=""
                        className="px-3 py-2 border-2 border-black rounded-lg text-xs font-bold cursor-pointer"
                      >
                        <option value="" disabled>Update</option>
                        <option value="order placed">Order Placed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: USERS */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-black uppercase mb-4">
            All Users ({users.length})
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-3 border-black rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-black text-white">
                  <th className="px-4 py-3 text-left text-sm font-black uppercase">Username</th>
                  <th className="px-4 py-3 text-left text-sm font-black uppercase">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-black uppercase">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-t-2 border-black bg-white hover:bg-gray-50">
                    <td className="px-4 py-3 font-bold">{user.username}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.email}</td>
                    <td className="px-4 py-3">
                    <span className={`
                    w-20
                    text-center
                    px-4 py-1
                    rounded-lg
                    text-xs
                    font-black
                    uppercase
                    border-2 border-black
                    inline-block
                    ${user.usertype === 'admin'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'}
                    `}>
                    {user.usertype}
                    </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
