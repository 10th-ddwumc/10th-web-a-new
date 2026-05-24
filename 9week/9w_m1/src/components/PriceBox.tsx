import { useDispatch, useSelector } from '../hooks/useCustomRedux';
import { clearCart } from '../slices/cartSlice';

const PriceBox = () => {
    const { total, amount, cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    if (cartItems.length === 0) return null;

    const handleInitializeCart = () => {
        if (window.confirm('장바구니를 초기화하시겠습니까?')) {
            dispatch(clearCart());
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-10 border-t border-gray-200">
            <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center text-xl font-bold text-gray-800">
                    <span>총 수량</span>
                    <span className="text-emerald-700">{amount}개</span>
                </div>
                <div className="flex justify-between items-center text-2xl font-extrabold text-gray-900">
                    <span>총 결제 금액</span>
                    <span className="text-emerald-700">₩{total.toLocaleString()}</span>
                </div>

                <div className="flex justify-center mt-6">
                    <button
                        onClick={handleInitializeCart}
                        className="px-8 py-3 bg-white border-2 border-red-400 text-red-500 font-bold rounded-lg hover:bg-red-50 transition-colors uppercase tracking-widest cursor-pointer shadow-sm active:scale-95"
                    >
                        장바구니 초기화
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PriceBox;