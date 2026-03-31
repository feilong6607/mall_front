import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Button, Typography } from 'antd';
import './ProductCard.css';

const { Text } = Typography;

const ProductCard = ({ product }) => {
  return (
    <Card
      className="product-card"
      cover={<img src={product.image} alt={product.name} className="product-image" />}
    >
      <Card.Meta
        title={
          <Link to={`/product/${product.id}`} className="product-name">
            {product.name}
          </Link>
        }
        description={
          <div className="product-info">
            <Text strong className="product-price">¥{product.price}</Text>
            <p className="product-description">{product.description}</p>
          </div>
        }
      />
      <div className="product-actions">
        <Link to={`/product/${product.id}`}>
          <Button type="primary" className="product-button">
            查看详情
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default ProductCard;