import { useDispatch } from 'react-redux';
import { closeModal } from '../modal/modalSlice';
import { clearCart } from '../store/cartSlice';

const Modal = () => {
  const dispatch = useDispatch();

  return (
    <aside
      className="fixed inset-0 flex items-center justify-center z-[100]"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
    >
      <div className="bg-white p-10 rounded-2xl shadow-2xl text-center w-96">
        <h4 className="mb-2 font-bold text-gray-900 text-xl">장바구니 비우기</h4>
        <p className="text-gray-500 text-sm mb-8">담긴 상품이 모두 삭제됩니다. 계속할까요?</p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => dispatch(closeModal())}
            className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition"
          >
            아니요
          </button>
          <button
            onClick={() => {
              dispatch(clearCart());
              dispatch(closeModal());
            }}
            className="flex-1 px-6 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition"
          >
            비우기
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Modal;