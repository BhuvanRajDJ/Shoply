import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from "react";
import { useDispatch } from 'react-redux';
import { CallApi } from '../utils/CallApi.js';  
import {ProductDetails} from './';
import { GB_CURRENCY } from '../utils/Constants.js';
import { addToCart } from '../redux/cartSlice.js';  

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState("1");
  const dispatch = useDispatch();
  
  const getProduct = () => { 
    CallApi(`data/products.json`)
    .then((productResults) => {
      setProduct(productResults[id]);
    });
  }

const addQuantityToProduct = () => {
  setProduct((product.quantity = quantity));
  return product;
}

useEffect(() => {
getProduct();
},[]);

if(!product?.title) 
  return <h1>Loading Product ...</h1>;

  return ( 
    product && (
    <div className='h-screen bg-gray-200' >

<div className='min-w-[1000px] max-w-[1500px] m-auto p-4' >
      <div className='grid grid-cols-10 gap-2'> 
      {/* left */}
            <div className='col-span-3 p-8 rounded  bg-white m-auto '>
              <img src={`${product.image}`} alt="Main product" />
            </div>

      {/* middle */}
      <div className='col-span-5 bg-white p-4 rounded divide-y divide-gray-400'>
        <div className='mb-3'>
         <ProductDetails product={product} ratings={true}/> 
        </div>
        <div className='text-base xl:text-lg mt-3'>
          <h2 className='text-lg font-semibold mb-2'>Product Description</h2>
          <p>{product.description}</p>
        </div>
      </div>
      {/* right */}
      <div className='col-span-2 p-4 rounded bg-white '>
      <div className='text-xl xl:text-2xl font-semibold'>
        {GB_CURRENCY.format(product.price)}</div>
      <div className='text-base xl:text-lg text-gray-500 text-right font-semibold'>
         MRP:{" "}
                <span className="line-through">
                  {GB_CURRENCY.format(product.oldPrice)}
                </span>
        </div>
      <div className='text-sm xl:text-base text-green-500 font-semibold mt-1'>Free Returns</div>
      <div className="text-sm xl:text-base text-blue-500 font-semibold mt-1">Free Delivery</div>
      <div className="text-base xl:text-lg text-green-700 font-semibold mt-1">In Stock</div>
      <div className="text-base xl:text-lg mt-1">Quantity: 
        <select 
        onChange = {(e) => setQuantity(e.target.value)}
        className='p-2 bg-white border rounded-md focus:border-indigo-600'>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
      </div>
      <Link to={"/checkout"}>
      <button 
      onClick = {() => dispatch(addToCart(addQuantityToProduct()
      ))}
      className='bg-yellow-400 w-full p-3 text-xs xl:text-sm'>
        Add to Cart
      </button>
      </Link>
            </div>
      </div>
      </div>
      </div>
    )
  )
}

export default ProductPage