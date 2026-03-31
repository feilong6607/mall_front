import React from 'react';
import { Typography, Button, Table, Spin, Alert, Empty } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const { Title, Text } = Typography;

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const columns = [
    {
      title: '商品',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="cart-product-info">
          <img src={record.image} alt={text} className="cart-product-image" />
          <span className="cart-product-name">{text}</span>
        </div>
      ),
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      render: (price) => <Text strong>¥{price}</Text>,
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (quantity, record) => (
        <div className="cart-quantity-control">
          <Button
            size="small"
            onClick={() => updateQuantity(record.id, quantity - 1)}
            disabled={quantity <= 1}
          >
            -
          </Button>
          <span className="cart-quantity">{quantity}</span>
          <Button
            size="small"
            onClick={() => updateQuantity(record.id, quantity + 1)}
          >
            +
          </Button>
        </div>
      ),
    },
    {
      title: '小计',
      dataIndex: 'subtotal',
      key: 'subtotal',
      render: (_, record) => (
        <Text strong>¥{record.price * record.quantity}</Text>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button
          danger
          icon={<DeleteOutlined />}
          onClick={() => removeFromCart(record.id)}
        >
          删除
        </Button>
      ),
    },
  ];

  const handleCheckout = () => {
    if (cart.length > 0) {
      Alert.success('结算成功！');
      clearCart();
    }
  };

  const handleClearCart = () => {
    clearCart();
    Alert.success('购物车已清空');
  };

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <Title level={2}>购物车</Title>
        <Empty description="购物车是空的" />
      </div>
    );
  }

  return (
    <div className="cart-container">
      <Title level={2}>购物车</Title>
      <Table
        columns={columns}
        dataSource={cart.map(item => ({ ...item, key: item.id, subtotal: item.price * item.quantity }))}
        pagination={false}
        footer={() => (
          <div className="cart-footer">
            <div className="cart-total">
              <Text strong className="cart-total-label">总计：</Text>
              <Text strong className="cart-total-price">¥{getCartTotal()}</Text>
            </div>
            <div className="cart-actions">
              <Button onClick={handleClearCart} className="mr-4">
                清空购物车
              </Button>
              <Button
                type="primary"
                size="large"
                icon={<ShoppingOutlined />}
                onClick={handleCheckout}
              >
                结算
              </Button>
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default Cart;