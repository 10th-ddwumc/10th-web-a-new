import { useSelector } from 'react-redux';
import { type RootState } from '../store/store';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = () => {
  const { amount } = useSelector((state: RootState) => state.cart);

  return (
    <nav className="flex justify-between items-center p-4 bg-purple-700 text-white shadow-md sticky top-0 z-50">
      <h1 className="text-2xl font-bold tracking-wider">MUSIC CART</h1>
      <div className="flex items-center relative p-2">
        <FaShoppingCart className="text-3xl" />
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {amount}
        </span>
      </div>
    </nav>
  );
};

export default Navbar;