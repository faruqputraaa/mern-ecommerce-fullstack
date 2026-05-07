import { useEffect, useState } from 'react';

import API from '../api/api';

import ProductCard from '../components/ProductCard';

function Products() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  // Fetch products
  const fetchProducts = async () => {

    try {

      const res = await API.get(
        '/products/fetch-products'
      );

      setProducts(res.data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchProducts();

  }, []);

  if (loading) {
    return (
      <div className='flex justify-center items-center h-[80vh]'>
        <h1 className='text-3xl font-bold'>
          Loading...
        </h1>
      </div>
    );
  }

return (
    <div className='flex flex-col gap-6'>
        <h1 className='text-4xl font-bold mb-8 text-center'>
            Products
        </h1>
        <div className='flex justify-center mb-10'>
            <div
            className='
            inline-grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-3
            gap-8
            '
            >

            {products.map((product) => (
                
                <ProductCard
                key={product._id}
                product={product}
                />
                
            ))}

        </div>
    </div>

</div>
);
}

export default Products;