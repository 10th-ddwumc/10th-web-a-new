import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { clearCart } from '../store/cartSlice';
import CartItem from './CartItem';

const CartContainer = () => {
  const { cartItems, total } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  if (cartItems.length === 0) {
    return <section className="text-center mt-10 text-white">장바구니가 비어 있습니다.</section>;
  }

  return (
    <section className="max-w-xl mx-auto mt-10 bg-neutral-900 p-6 rounded-xl">
      <h2 className="text-2xl font-bold text-center mb-6 text-white">장바구니</h2>
      
      <div className="flex flex-col w-full">
        {cartItems.map((item) => (
          <CartItem key={item.id} {...item} />
        ))}
      </div>

      <div className="border-t border-gray-700 mt-6 pt-4 text-center">
        <div className="flex justify-between font-bold text-lg mb-4 text-white">
          <span>총 금액</span>
          <span>{total.toLocaleString()}원</span>
        </div>
        <button
          onClick={() => dispatch(clearCart())}
          className="border border-red-500 text-red-500 px-4 py-1 hover:bg-red-50"
        >
          장바구니 비우기
        </button>
      </div>
    </section>
  );
};

export default CartContainer;