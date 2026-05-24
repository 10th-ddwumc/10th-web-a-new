import CartList from './components/CartList';
import Navbar from './components/Navbar';
import PriceBox from './components/PriceBox';
import Modal from './components/Modal';
import useCartStore from './store/useCartStore';

function App() {
    const isOpen = useCartStore((state) => state.isOpen);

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
