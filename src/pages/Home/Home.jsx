import React, { useState, useEffect } from 'react';
import { Typography, Row, Col, Button, Carousel } from 'antd';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { getProducts } from '../../mock/products';
import './Home.css';

const { Title, Paragraph } = Typography;

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.slice(0, 4)); // 只显示前4个商品
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };

    fetchProducts();
  }, []);

  const carouselItems = [
    {
      title: '欢迎来到电商商城',
      description: '提供优质的电子产品和服务',
      image: 'https://img.freepik.com/free-photo/modern-electronics-store-with-laptops-smartphones_23-2149464000.jpg?size=626&ext=jpg',
    },
    {
      title: '限时优惠',
      description: '全场商品8折起',
      image: 'https://img.freepik.com/free-photo/sale-discounts-shopping-cart_23-2149128711.jpg?size=626&ext=jpg',
    },
    {
      title: '新品上市',
      description: '最新款电子产品等你来选',
      image: 'https://img.freepik.com/free-photo/modern-smartphones-tablets-laptop_23-2149464001.jpg?size=626&ext=jpg',
    },
  ];

  return (
    <div className="home-container">
      <div style={{ marginBottom: '40px', width: '100%', height: '500px' }}>
        <Carousel dots>
          {carouselItems.map((item, index) => (
            <div key={index}>
              <img src={item.image} alt={item.title} style={{ width: '100%', height: '500px', objectFit: 'cover' }} />
            </div>
          ))}
        </Carousel>
      </div>

      <div className="home-featured">
        <Title level={2}>热门商品</Title>
        <Row gutter={[16, 16]}>
          {products.map(product => (
            <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </div>

      <div className="home-about">
        <Title level={2}>关于我们</Title>
        <Paragraph>
          电商商城成立于2026年，是一家专注于电子产品销售的在线购物平台。我们致力于为用户提供高品质的产品和优质的购物体验，
          涵盖手机、电脑、平板、耳机、手表等多种电子产品。我们的目标是成为您信赖的电子产品购物首选。
        </Paragraph>
        <Link to="/products">
          <Button type="default" size="large">
            浏览全部商品
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;