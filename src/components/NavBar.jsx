import {shoply} from '../assests/images/index.js';
import {Link} from "react-router-dom"
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import {Search} from './'
import { useSelector } from 'react-redux';


const NavBar = () => {
  const cart = useSelector((state) => state.cart.productsNumber);
  return (
    <header className='min-w-[1000px]'>
      <div className="flex bg-blue-500 text-white h-[60px]">
        {/* Left: Logo and Delivery */}
        <div className="flex items-center m-4">
          <Link to="/">
            <img className="h-[35px] w-[100px] m-3 -ml-2" src={shoply} alt="Shoply Logo" />
          </Link>
          <div className="pr-4 pl-4">
            <div className="text-xs xl:text-sm">Deliver to</div>
            <div className="text-sm xl:text-base font-bold">India</div>
          </div>
        </div>
        {/* Center: Search */}
        <div className="flex-grow relative items-center">
          <Search />
        </div>
        {/* Right: Account, Orders, Cart */}
        <div className="flex items-center m-4">
          <div className="pr-4 pl-4">
            <div className="text-xs xl:text-sm">Hello, sign in</div>
            <div className="text-sm xl:text-base font-bold">Accounts & Lists</div>
          </div>
          <div className="pr-4 pl-4">
            <div className="text-xs xl:text-sm">Returns</div>
            <div className="text-sm xl:text-base font-bold">& Orders</div>
          </div>
          <Link to={"/checkout"}>
            <div className="flex items-center pr-3 pl-3">
            <ShoppingCartIcon className="h-[32px] w-[32px]" />
            <div className="relative">
                <div className="absolute right-[9px] font-bold m-2 text-orange-400">
                  {cart}
                </div>
              </div>
              <div className="ml-2 text-xs xl:text-sm font-bold">Cart</div>
            </div>
          </Link>
        </div>
      </div>
      <div className='flex space-x-6 bg-indigo-950 text-white h-[40px] items-center px-6'>
        <div>Today's Deals</div>
        <div>Customer Service</div>
        <div>Registry</div>
        <div>Gift Cards</div>
        <div>Sell</div>
      </div>
    </header>
  );
}

export default NavBar