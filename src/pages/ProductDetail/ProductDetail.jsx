import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Typography, Button, Spin, Alert } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { getProductById } from '../../mock/products';
import { useCart } from '../../context/CartContext';
import './ProductDetail.css';

const { Title, Text, Paragraph } = Typography;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        if (data) {
          setProduct(data);
        } else {
          setError('商品不存在');
        }
      } catch (err) {
        setError('获取商品信息失败');
        console.error('Failed to fetch product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      Alert.success('商品已添加到购物车');
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <Alert message={error} type="error" />
        <Button onClick={handleGoBack} className="mt-4">
          返回
        </Button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error-container">
        <Alert message="商品不存在" type="error" />
        <Button onClick={handleGoBack} className="mt-4">
          返回
        </Button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <Button onClick={handleGoBack} className="mb-4">
        返回
      </Button>
      <Row gutter={[32, 32]}>
        <Col xs={24} md={12}>
          <div className="product-image-container">
            <img src={product.image} alt={product.name} className="product-image" />
          </div>
        </Col>
        <Col xs={24} md={12}>
          <div className="product-info">
            <Title level={2}>{product.name}</Title>
            <Text strong className="product-price">¥{product.price}</Text>
            <Paragraph className="product-description">{product.description}</Paragraph>
            <div className="product-category">
              <Text>分类: {product.category}</Text>
            </div>
            <div className="product-actions">
              <Button
                type="primary"
                size="large"
                icon={<ShoppingCartOutlined />}
                onClick={handleAddToCart}
                className="add-to-cart-button"
              >
                添加到购物车
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default ProductDetail;