import { useDispatch } from 'react-redux';
import { increase, decrease, removeItem } from '../store/cartSlice';
import { FaChevronUp, FaChevronDown, FaTrash } from 'react-icons/fa';

interface CartItemProps {
  id: string;
  title: string;
  singer: string;
  price: string;
  img: string;
  amount: number;
}

const CartItem = ({ id, title, singer, price, img, amount }: CartItemProps) => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-white/10">
      <img src={img} alt={title} className="w-16 h-16 rounded-lg object-cover shrink-0" />

      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold text-sm truncate">{title}</p>
        <p className="text-gray-400 text-xs mt-0.5">{singer}</p>
        <p className="text-gray-300 text-sm font-bold mt-1">₩{Number(price).toLocaleString()}</p>
      </div>

      <div className="flex flex-col items-center gap-1">
        <button onClick={() => dispatch(increase({ id }))} className="text-gray-500 hover:text-white transition">
          <FaChevronUp size={10} />
        </button>
        <span className="text-white text-sm font-bold w-5 text-center">{amount}</span>
        <button onClick={() => dispatch(decrease({ id }))} className="text-gray-500 hover:text-white transition">
          <FaChevronDown size={10} />
        </button>
      </div>

      <button onClick={() => dispatch(removeItem({ id }))} className="text-gray-600 hover:text-white transition ml-2">
        <FaTrash size={12} />
      </button>
    </div>
  );
};

export default CartItem;