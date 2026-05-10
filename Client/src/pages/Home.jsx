import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';
import ProductCard from '../components/ProductCard';

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          API.get('/products/fetch-products'),
          API.get('/products/fetch-categories'),
        ]);
        setFeaturedProducts(prodRes.data.slice(0, 6));
        setTotalProducts(prodRes.data.length);
        setCategories(catRes.data || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="w-full bg-white border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-tight">
              Style That<br />
              <span className="text-blue-600">Speaks</span> Loud
            </h1>
            <p className="text-lg text-gray-600 font-medium max-w-md">
              Discover our curated collection of premium products at unbeatable prices. Shop smart, look great.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="
                  px-8 py-4
                  bg-black text-white
                  border-4 border-black
                  rounded-xl
                  text-sm font-black uppercase tracking-widest
                  shadow-[6px_6px_0px_0px_rgba(59,130,246,1)]
                  hover:shadow-none
                  hover:translate-x-1
                  hover:translate-y-1
                  transition-all duration-200
                "
              >
                Shop Now
              </Link>
              <Link
                to="/register"
                className="
                  px-8 py-4
                  bg-white text-black
                  border-4 border-black
                  rounded-xl
                  text-sm font-black uppercase tracking-widest
                  shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
                  hover:shadow-none
                  hover:translate-x-1
                  hover:translate-y-1
                  transition-all duration-200
                "
              >
                Join Us
              </Link>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
      
              <img className="w-9/12" src='public/logo.png' alt="Logo" />
            
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="w-full bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16">
          <div className="text-center">
          <h3 className="text-3xl md:text-4xl font-black">{totalProducts}</h3>            
          <p className="text-sm font-bold uppercase tracking-wider text-gray-300">Products</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-black">24/7</h3>
            <p className="text-sm font-bold uppercase tracking-wider text-gray-300">Support</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-black">Free</h3>
            <p className="text-sm font-bold uppercase tracking-wider text-gray-300">Shipping</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-black">100%</h3>
            <p className="text-sm font-bold uppercase tracking-wider text-gray-300">Secure</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      {categories.length > 0 && (
        <section className="w-full bg-white border-b-4 border-black py-12">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-8 text-center">
              Shop by Category
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((cat, index) => (
                <Link
                  key={index}
                  to="/products"
                  className="
                    px-6 py-3
                    bg-white text-black
                    border-3 border-black
                    rounded-xl
                    text-sm font-black uppercase tracking-wider
                    shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                    hover:shadow-none
                    hover:translate-x-0.5
                    hover:translate-y-0.5
                    transition-all duration-200
                  "
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURED PRODUCTS */}
      <section className="w-full py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-8 text-center">
            Featured Products
          </h2>

          {loading ? (
            <p className="text-center text-lg font-bold">Loading...</p>
          ) : featuredProducts.length === 0 ? (
            <p className="text-center text-gray-500 font-medium">No products available yet.</p>
          ) : (
            <div className="flex justify-center">
              <div className="inline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-center mt-10">
            <Link
              to="/products"
              className="
                px-8 py-4
                bg-blue-600 text-white
                border-4 border-black
                rounded-xl
                text-sm font-black uppercase tracking-widest
                shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
                hover:shadow-none
                hover:translate-x-1
                hover:translate-y-1
                transition-all duration-200
              "
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="w-full bg-white border-t-4 border-black py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-8 text-center">
            Why Choose EZStore
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-black uppercase mb-2">Fast Delivery</h3>
              <p className="text-gray-600 font-medium text-sm">
                Get your orders delivered quickly and efficiently right to your doorstep.
              </p>
            </div>

            <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-black uppercase mb-2">Secure Payment</h3>
              <p className="text-gray-600 font-medium text-sm">
                Your transactions are protected with industry-standard security measures.
              </p>
            </div>

            <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-xl font-black uppercase mb-2">Premium Quality</h3>
              <p className="text-gray-600 font-medium text-sm">
                We curate only the finest products from trusted brands and sellers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-gray-300 font-medium text-lg mb-8 max-w-lg mx-auto">
            Join thousands of happy customers. Create your account today and get exclusive deals.
          </p>
          <Link
            to="/products"
            className="
              inline-block
              px-10 py-5
              bg-blue-600 text-white
              border-4 border-white
              rounded-xl
              text-sm font-black uppercase tracking-widest
              shadow-[6px_6px_0px_0px_rgba(59,130,246,1)]
              hover:shadow-none
              hover:translate-x-1
              hover:translate-y-1
              transition-all duration-200
            "
          >
            Explore Products
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
