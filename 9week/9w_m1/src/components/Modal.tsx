import { useDispatch } from '../hooks/useCustomRedux';
import { closeModal } from '../features/modal/modalSlice';
import { clearCart } from '../features/cart/cartSlice';

const Modal = () => {
    const dispatch = useDispatch();

    return (
        <aside className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white w-[90%] max-w-md p-8 rounded-xl shadow-2xl text-center">
                <h4 className="text-xl font-bold text-gray-800 mb-8">
                    담아둔 모든 음반을 삭제하시겠습니까?
                </h4>

                <div className="flex justify-center gap-4">
                    <button
                        type="button"
                        onClick={() => {
                            dispatch(clearCart());
                            dispatch(closeModal());
                        }}
                        className="px-6 py-2 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-md active:scale-95"
                    >
                        네
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch(closeModal())}
                        className="px-6 py-2 bg-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-300 transition-colors shadow-sm active:scale-95"
                    >
                        아니오
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Modal;