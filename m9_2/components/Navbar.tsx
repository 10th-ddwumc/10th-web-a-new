import { useSelector } from 'react-redux';
import { type RootState } from '../store/store';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = () => {
  const { amount } = useSelector((state: RootState) => state.cart);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white shadow-md sticky top-0 z-50 border-b border-white/10">
      <h1 className="text-xl font-bold tracking-widest">MUSIC CART</h1>
      <div className="relative p-2">
        <FaShoppingCart className="text-2xl" />
        <span className="absolute -top-1 -right-1 bg-white text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {amount}
        </span>
      </div>
    </nav>
  );
};

export default Navbar;