import CartList from './components/CartList';
import Navbar from './components/Navbar';
import PriceBox from './components/PriceBox';
import Modal from './components/Modal';
import { useSelector } from './hooks/useCustomRedux';

function App() {
  const { isOpen } = useSelector((state) => state.modal);

  return (
    <main className="min-h-screen bg-gray-50">
      {isOpen && <Modal />}
      <Navbar />
      <CartList />
      <PriceBox />
    </main>
  );
}

export default App;