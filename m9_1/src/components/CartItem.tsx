import { useDispatch } from 'react-redux';
import { increase, decrease, removeItem } from '../store/cartSlice';
import { FaChevronUp, FaChevronDown } from 'react-icons/fa';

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
    <div style={{ display: 'flex', alignItems: 'center', width: '95%', padding: '16px', borderBottom: '1px solid #333' }}>
      <img src={img} alt={title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
      
      <div style={{ flex: 1, marginLeft: '16px', textAlign: 'left' }}>
        <h4 style={{ margin: 0, fontSize: '14px', color: '#fff' }}>{title}</h4>
        <p style={{ margin: '4px 0', fontSize: '12px', color: '#aaa' }}>{singer}</p>
        <p className="text-xs font-bold mt-5">${Number(price).toLocaleString()}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <button onClick={() => dispatch(increase({ id }))}><FaChevronUp size={10} color="white" /></button>
        <span style={{ margin: '4px 0', fontSize: '14px', color: 'white' }}>{amount}</span>
        <button onClick={() => dispatch(decrease({ id }))}><FaChevronDown size={10} color="white" /></button>
      </div>
    </div>
  );
};

export default CartItem;