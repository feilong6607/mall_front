import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCartOutlined, SearchOutlined } from '@ant-design/icons';
import { Badge, Input, Menu, Layout } from 'antd';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const { Header } = Layout;

const Navbar = () => {
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      const searchTerm = e.target.value;
      if (searchTerm) {
        navigate(`/products?search=${searchTerm}`);
      }
    }
  };

  return (
    <Header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          电商商城
        </Link>
        
        <Menu mode="horizontal" className="navbar-menu">
          <Menu.Item key="home">
            <Link to="/">首页</Link>
          </Menu.Item>
          <Menu.Item key="products">
            <Link to="/products">商品列表</Link>
          </Menu.Item>
        </Menu>
        
        <div className="navbar-right">
          <Input
            placeholder="搜索商品"
            prefix={<SearchOutlined />}
            onPressEnter={handleSearch}
            className="navbar-search"
          />
          
          <Link to="/cart" className="navbar-cart">
            <Badge count={cartCount} showZero>
              <ShoppingCartOutlined style={{ fontSize: 20 }} />
            </Badge>
          </Link>
        </div>
      </div>
    </Header>
  );
};

export default Navbar;