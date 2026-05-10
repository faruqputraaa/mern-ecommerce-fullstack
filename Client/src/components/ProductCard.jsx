import { useNavigate } from 'react-router-dom';
import API from '../api/api';

const ProductCard = ({ product }) => {

  const navigate = useNavigate();

  const {
    _id,
    title,
    description,
    price,
    discount,
    mainImg
  } = product;

  const discountedPrice =
    price - (price * discount) / 100;

  const handleAddToCart = async () => {

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');

    if (!token || !userId) {
      alert('Please login first!');
      return;
    }

    try {

      await API.post('/cart/add-to-cart', {
        userId,
        title,
        description,
        mainImg,
        size: 'M',
        quantity: 1,
        price,
        discount,
      });

      alert('Added to cart!');

    } catch (err) {

      alert('Failed to add to cart');

      console.log(err);
    }
  };

  const handleNavigate = () => {
    navigate(`/product/${_id}`);
  };

  return (

    <div className="
      group
      bg-white 
      border-4 border-black 
      rounded-2xl 
      p-6 
      w-full 
      max-w-sm 
      transition-all duration-300
      shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
      hover:shadow-none
      hover:translate-x-1
      hover:translate-y-1
    ">

      {/* CLICK IMAGE */}
      <div
        onClick={handleNavigate}
        className="
          relative
          bg-gray-100 
          border-2 border-black 
          rounded-xl 
          overflow-hidden 
          h-64 
          flex items-center justify-center
          cursor-pointer
        "
      >

        {discount > 0 && (
          <div className="
            absolute top-3 left-3
            bg-red-500 text-white
            text-xs font-black
            px-3 py-1.5
            border-2 border-black
            rounded-lg
            shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
            hover:scale-150
            transition-transform duration-300
            hover:left-5
          ">
            {discount}% OFF
          </div>
        )}

        <img
          src={mainImg}
          alt={title}
          className="
            w-full h-full
            object-contain
            p-4
            group-hover:scale-105
            transition-transform duration-300
          "
        />

      </div>

      <div className="mt-6 space-y-3">

        <div className="flex justify-between items-start">

          <h2 className="
            text-2xl
            font-black
            leading-tight
            uppercase
            tracking-tighter
          ">
            {title}
          </h2>

        </div>

        <p className="
          text-gray-600
          font-medium
          line-clamp-2
          text-sm
          leading-relaxed
        ">
          {description}
        </p>

        <div className="pt-2">

          <p className="
            text-gray-400
            line-through
            text-sm
            font-bold
          ">
            Rp {price.toLocaleString()}
          </p>

          <h3 className="
            text-3xl
            font-black
            text-black
          ">
            Rp {discountedPrice.toLocaleString()}
          </h3>

        </div>

        <button
          onClick={handleAddToCart}
          className="
            inline-flex items-center justify-center
            mt-4
            w-full 
            bg-blue-600 
            text-white 
            py-4 px-6
            border-4 border-black 
            rounded-xl 
            text-sm font-black uppercase tracking-widest
            transition-all duration-200
            shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
            hover:shadow-none
            hover:translate-x-0.5
            hover:translate-y-0.5
            active:scale-95
            cursor-pointer
          "
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
};

export default ProductCard; 