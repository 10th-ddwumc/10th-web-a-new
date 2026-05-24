import CartList from './components/CartList';
import Navbar from './components/Navbar';
import PriceBox from './components/PriceBox';

function App() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <CartList />
      <PriceBox />
    </main>
  );
}

export default App;