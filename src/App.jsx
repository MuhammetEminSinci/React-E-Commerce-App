import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext'; // Import burada
import MainLayout from './components/layout/MainLayout';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CartPage from './pages/CartPage'; 
import ProductDetailPage from './pages/ProductDetailPage';

function App() {
  return (
    // 1. ToastProvider en dışta (veya CartProvider üstünde) durur.
    <ToastProvider>
      
      {/* 2. CartProvider uygulamanın durumunu yönetir */}
      <CartProvider>
        
        {/* 3. Router yönlendirmeleri yapar */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="shop" element={<ShopPage />} />
              <Route path="product/:id" element={<ProductDetailPage />} />
              <Route path="cart" element={<CartPage />} />
            </Route>
          </Routes>
        </BrowserRouter>

      </CartProvider>
    </ToastProvider>
  );
}

export default App;