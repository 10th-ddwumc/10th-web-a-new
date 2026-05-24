import { useSelector } from '../hooks/useCustomRedux';
import CartItem from './CartItem';
import type { Lp } from '../types/cart';

const CartList = () => {
    const { cartItems } = useSelector((state) => state.cart);

    if (cartItems.length === 0) {
        return (
            <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">당신의 장바구니</h2>
                <p className="text-gray-500 text-lg">현재 비어 있습니다.</p>
            </div>
        );
    }

    return (
        <section className="max-w-4xl mx-auto px-6 py-10">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10 uppercase tracking-widest">
                당신의 장바구니
            </h2>
            <div className="space-y-6">
                {cartItems.map((item: Lp) => (
                    <CartItem key={item.id} lp={item} />
                ))}
            </div>
        </section>
    );
};

export default CartList;