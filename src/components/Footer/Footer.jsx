import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from 'antd';
import './Footer.css';

const { Footer } = Layout;

const FooterComponent = () => {
  return (
    <Footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>电商商城</h3>
          <p>提供优质的电子产品和服务</p>
        </div>
        
        <div className="footer-section">
          <h4>快速链接</h4>
          <ul>
            <li><Link to="/">首页</Link></li>
            <li><Link to="/products">商品列表</Link></li>
            <li><Link to="/cart">购物车</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>联系我们</h4>
          <p>电话: 123-456-7890</p>
          <p>邮箱: info@example.com</p>
        </div>
      </div>
      <div className="footer-copyright">
        © {new Date().getFullYear()} 电商商城. 保留所有权利.
      </div>
    </Footer>
  );
};

export default FooterComponent;