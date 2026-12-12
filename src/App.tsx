import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { StoreDataProvider } from './context/StoreDataContext';
import { AdminPage } from './pages/AdminPage';
import { HomePage } from './pages/HomePage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreDataProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </StoreDataProvider>
    </MotionConfig>
  );
}
