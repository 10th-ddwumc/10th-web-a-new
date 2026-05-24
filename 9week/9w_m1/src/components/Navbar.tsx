import { FaShoppingCart } from 'react-icons/fa';
import { useEffect } from 'react';
import { useDispatch, useSelector } from '../hooks/useCustomRedux';
import { calculateTotals } from '../features/cart/cartSlice';

const Navbar = () => {
    const { amount, cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(calculateTotals());
    }, [dispatch, cartItems]);

    return (
        <nav className="bg-emerald-800 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1
                    onClick={() => {
                        window.location.href = '/';
                    }}
                    className="text-2xl font-bold tracking-tight cursor-pointer hover:text-emerald-100 transition-colors"
                >
                    UMC PlayList
                </h1>

                <div className="relative flex items-center group cursor-pointer">
                    <FaShoppingCart className="text-3xl transition-transform group-hover:scale-110" />
                    <div className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-emerald-800 shadow-sm">
                        {amount}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;