import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { openModal } from '../modal/modalSlice';
import CartItem from './CartItem';

const CartContainer = () => {
  const { cartItems, total } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  if (cartItems.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center mt-24 text-gray-400">
        <p className="text-lg">장바구니가 비어 있습니다.</p>
      </section>
    );
  }

  return (
    <section className="max-w-2xl mx-auto mt-10 px-4">
      <div className="bg-neutral-900 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">장바구니</h2>
          <p className="text-gray-400 text-sm mt-1">{cartItems.length}개 항목</p>
        </div>

        <div className="px-6">
          {cartItems.map((item) => (
            <CartItem key={item.id} {...item} />
          ))}
        </div>

        <div className="p-6 border-t border-white/10">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400">총 금액</span>
            <span className="text-white text-xl font-bold">₩{total.toLocaleString()}</span>
          </div>
          <button
            onClick={() => dispatch(openModal())}
            className="w-full py-3 rounded-xl font-medium border border-white/20 text-gray-300 hover:bg-white hover:text-black transition"
          >
            장바구니 비우기
          </button>
        </div>
      </div>
    </section>
  );
};

export default CartContainer;