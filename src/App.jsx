import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import Navbar from './components/Navbar/Navbar';
import FooterComponent from './components/Footer/Footer';
import Home from './pages/Home/Home';
import ProductList from './pages/ProductList/ProductList';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import Cart from './pages/Cart/Cart';
import TestCarousel from './pages/TestCarousel/TestCarousel';
import { CartProvider } from './context/CartContext';
import './App.css';

const { Content } = Layout;

function App() {
  return (
    <Router>
      <CartProvider>
        <Layout className="app-layout">
          <Navbar />
          <Content className="app-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/test-carousel" element={<TestCarousel />} />
            </Routes>
          </Content>
          <FooterComponent />
        </Layout>
      </CartProvider>
    </Router>
  );
}

export default App;