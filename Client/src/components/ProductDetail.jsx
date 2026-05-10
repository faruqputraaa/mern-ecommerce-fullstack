import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/api';

const ProductDetail = () => {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [selectedImg, setSelectedImg] = useState('');
    const [selectedSize, setSelectedSize] = useState('');

    useEffect(() => {

        const fetchProduct = async () => {

            try {
                const res = await API.get(`/products/fetch-product-details/${id}`);
                setProduct(res.data);
                setSelectedImg(res.data.mainImg);

                if (res.data.sizes?.length > 0) {
                    setSelectedSize(res.data.sizes[0]);
                }

            } catch (err) {
                console.log(err);
            }
        };

        fetchProduct();

    }, [id]);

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
                title: product.title,
                description: product.description,
                mainImg: product.mainImg,
                size: selectedSize,
                quantity: 1,
                price: product.price,
                discount: product.discount,
            });

            alert('Added to cart!');

        } catch (err) {

            console.log(err);

            alert('Failed to add to cart');
        }
    };

    if (!product) {
        return (
            <div className="text-center py-20 text-2xl font-black">
                Loading...
            </div>
        );
    }

    const discountedPrice =
        product.price - (product.price * product.discount) / 100;

    return (

        <div className="max-w-7xl mx-auto px-6 py-12">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* LEFT IMAGE SECTION */}
                <div>

                    <div className="
                        border-4 border-black
                        rounded-3xl
                        overflow-hidden
                        bg-gray-100
                        h-125
                        flex items-center justify-center
                        shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
                    ">
                        <img
                            src={selectedImg}
                            alt={product.title}
                            className="w-full h-full object-contain p-6"
                        />
                    </div>

                    {/* THUMBNAILS */}
                    <div className="flex gap-4 mt-6 flex-wrap">

                        <img
                            src={product.mainImg}
                            alt=""
                            onClick={() => setSelectedImg(product.mainImg)}
                            className={`
                                w-24 h-24 object-cover
                                border-4 rounded-xl cursor-pointer
                                ${selectedImg === product.mainImg
                                    ? 'border-blue-600'
                                    : 'border-black'}
                            `}
                        />

                        {product.carousel?.map((img, index) => (

                            <img
                                key={index}
                                src={img}
                                alt=""
                                onClick={() => setSelectedImg(img)}
                                className={`
                                    w-24 h-24 object-cover
                                    border-4 rounded-xl cursor-pointer
                                    ${selectedImg === img
                                        ? 'border-blue-600'
                                        : 'border-black'}
                                `}
                            />
                        ))}

                    </div>

                </div>

                {/* RIGHT CONTENT */}
                <div className="space-y-6">

                    <div>

                        <p className="
                            inline-block
                            bg-black text-white
                            px-4 py-2
                            rounded-xl
                            text-sm font-black uppercase
                        ">
                            {product.category}
                        </p>

                    </div>

                    <h1 className="
                        text-5xl
                        font-black
                        uppercase
                        leading-tight
                    ">
                        {product.title}
                    </h1>

                    <p className="
                        text-gray-600
                        text-lg
                        leading-relaxed
                    ">
                        {product.description}
                    </p>

                    {/* PRICE */}
                    <div className="space-y-2">

                        {product.discount > 0 && (
                            <p className="
                                text-gray-400
                                line-through
                                text-xl
                                font-bold
                            ">
                                Rp {product.price.toLocaleString()}
                            </p>
                        )}

                        <div className="flex items-center gap-4">

                            <h2 className="
                                text-5xl
                                font-black
                            ">
                                Rp {discountedPrice.toLocaleString()}
                            </h2>

                            {product.discount > 0 && (
                                <span className="
                                    bg-red-500
                                    text-white
                                    px-4 py-2
                                    rounded-xl
                                    border-2 border-black
                                    font-black
                                ">
                                    {product.discount}% OFF
                                </span>
                            )}

                        </div>

                    </div>

                    {/* SIZE */}
                    <div>

                        <h3 className="
                            text-xl
                            font-black
                            mb-4
                        ">
                            SELECT SIZE
                        </h3>

                        <div className="flex gap-4 flex-wrap">

                            {product.sizes?.map((size, index) => (

                                <button
                                    key={index}
                                    onClick={() => setSelectedSize(size)}
                                    className={`
                                        w-16 h-16
                                        border-4
                                        rounded-xl
                                        font-black
                                        text-lg
                                        transition-all
                                        cursor-pointer
                                        ${selectedSize === size
                                            ? 'bg-black text-white border-black'
                                            : 'bg-white border-black'}
                                    `}
                                >
                                    {size}
                                </button>

                            ))}

                        </div>

                    </div>

                    {/* BUTTON */}
                    <button
                        onClick={handleAddToCart}
                        className="
                            w-full
                            bg-blue-600
                            text-white
                            py-5
                            border-4 border-black
                            rounded-2xl
                            text-xl
                            font-black
                            uppercase
                            tracking-widest
                            shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
                            hover:translate-x-1
                            hover:translate-y-1
                            hover:shadow-none
                            transition-all
                            cursor-pointer
                        "
                    >
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>
    );
};

export default ProductDetail;