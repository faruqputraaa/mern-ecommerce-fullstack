import { useEffect, useState } from 'react';
import API from '../api/api';
import ProductCard from '../components/ProductCard';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('none');
  const [banner, setBanner] = useState('');

const fetchProducts = async () => {
  try {

    const [productsRes, bannerRes] = await Promise.all([
      API.get('/products/fetch-products'),
      API.get('/admin/fetch-banner')
    ]);

    setProducts(productsRes.data);
    setBanner(bannerRes.data);

  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = ['all', ...new Set(products.map((p) => p.category).filter(Boolean))];

  const filteredProducts = products.filter((product) => {
    if (categoryFilter === 'all') return true;
    return product.category?.toLowerCase() === categoryFilter.toLowerCase();
  });

  const sortedAndFilteredProducts = [...filteredProducts].sort((a, b) => {
    const getFinalPrice = (p) => p.price - (p.price * (p.discount || 0)) / 100;

    if (sortBy === 'price-asc') {
      return getFinalPrice(a) - getFinalPrice(b);
    }
    if (sortBy === 'price-desc') {
      return getFinalPrice(b) - getFinalPrice(a);
    }
    if (sortBy === 'alpha-asc') {
      return a.title.localeCompare(b.title);
    }
    if (sortBy === 'alpha-desc') {
      return b.title.localeCompare(a.title);
    }
    return 0;
  });

  if (loading) {
    return (
      <div className='flex justify-center items-center h-[80vh]'>
        <h1 className='text-3xl font-bold'>Loading...</h1>
      </div>
    );
  }

  return (
    <div className='flex flex-col gap-6 max-w-7xl mx-auto px-4'>
    {banner && (
      <div className="w-screen relative left-1/2 -translate-x-1/2 mb-8">
        <img
          src={banner}
          alt="Banner"
          className="
            w-full
            h-[300px]
            md:h-[450px]
            lg:h-[550px]
            object-cover
          object-[center_60%]
            block
          "
        />
      </div>
    )}
      <h1 className='text-4xl font-black mb-4 text-center uppercase tracking-tighter'>
        Products
      </h1>

      <div className='flex flex-wrap gap-4 justify-center items-center mb-6'>
        
        <div className='flex flex-col gap-1'>
          <label className='text-xs font-black uppercase tracking-wider text-black'>Category</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className='bg-white border-4 border-black font-bold px-4 py-2 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] outline-none cursor-pointer capitalize'
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className='flex flex-col gap-1'>
          <label className='text-xs font-black uppercase tracking-wider text-black'>Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className='bg-white border-4 border-black font-bold px-4 py-2 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] outline-none cursor-pointer'
          >
            <option value='none'>Default</option>
            <option value='price-asc'>Price: Lowest</option>
            <option value='price-desc'>Price: Highest</option>
            <option value='alpha-asc'>Name: A - Z</option>
            <option value='alpha-desc'>Name: Z - A</option>
          </select>
        </div>

      </div>

      <div className='flex justify-center mb-10'>
        {sortedAndFilteredProducts.length === 0 ? (
          <div className='text-center py-12 border-4 border-dashed border-black rounded-2xl w-full max-w-md bg-gray-50'>
            <p className='text-xl font-black uppercase'>No Products Found</p>
          </div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-20 items-stretch'>
            {sortedAndFilteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;