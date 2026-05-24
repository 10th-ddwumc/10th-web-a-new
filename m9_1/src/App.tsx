import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { type RootState } from './store/store';
import { calculateTotals } from './store/cartSlice';
import Navbar from './components/Navbar';
import CartContainer from './components/CartContainer';

function App() {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state: RootState) => state.cart);

  useEffect(() => {
    dispatch(calculateTotals());
  }, [cartItems, dispatch]);

  return (
    <>
      <Navbar />
      <CartContainer />
    </>
  );
}

export default App;