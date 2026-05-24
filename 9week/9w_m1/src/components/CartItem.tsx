import { FaChevronUp, FaChevronDown } from 'react-icons/fa';
import { useDispatch } from '../hooks/useCustomRedux';
import { decrease, increase, removeItem } from '../features/cart/cartSlice';
import type { Lp } from '../types/cart';

interface CartItemProps {
    lp: Lp;
}

const CartItem = ({ lp }: CartItemProps) => {
    const dispatch = useDispatch();

    const handleIncreaseCount = () => {
        dispatch(increase({ id: lp.id }));
    };

    const handleDecreaseCount = () => {
        dispatch(decrease({ id: lp.id }));
    };

    return (
        <article className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
            <div className="flex items-center gap-6">
                <img
                    src={lp.img}
                    alt={`${lp.title}의 LP 이미지`}
                    className="w-24 h-24 object-cover rounded-lg shadow-sm"
                />

                <div className="flex flex-col">
                    <h3 className="text-xl font-bold text-gray-800">{lp.title}</h3>
                    <p className="text-emerald-700 font-medium">{lp.singer}</p>
                    <p className="text-gray-500 mt-1 font-semibold">
                        ₩{Number(lp.price).toLocaleString()}
                    </p>
                    <button
                        onClick={() => dispatch(removeItem({ id: lp.id }))}
                        className="text-red-400 text-sm font-medium mt-2 hover:text-red-600 transition-colors w-fit"
                    >
                        삭제
                    </button>
                </div>
            </div>

            <div className="flex flex-col items-center gap-1">
                <button
                    onClick={handleIncreaseCount}
                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors"
                    aria-label="Increase amount"
                >
                    <FaChevronUp className="text-lg" />
                </button>

                <span className="text-lg font-bold text-gray-700 w-8 text-center">
                    {lp.amount}
                </span>

                <button
                    onClick={handleDecreaseCount}
                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors"
                    aria-label="Decrease amount"
                >
                    <FaChevronDown className="text-lg" />
                </button>
            </div>
        </article>
    );
};

export default CartItem;