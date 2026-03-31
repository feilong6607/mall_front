import React from 'react';
import { Carousel } from 'antd';

const TestCarousel = () => {
  const carouselItems = [
    {
      image: 'https://img.freepik.com/free-photo/modern-electronics-store-with-laptops-smartphones_23-2149464000.jpg?size=626&ext=jpg',
    },
    {
      image: 'https://img.freepik.com/free-photo/sale-discounts-shopping-cart_23-2149128711.jpg?size=626&ext=jpg',
    },
    {
      image: 'https://img.freepik.com/free-photo/modern-smartphones-tablets-laptop_23-2149464001.jpg?size=626&ext=jpg',
    },
  ];

  return (
    <div style={{ width: '100%', height: '500px' }}>
      <h1>测试轮播图</h1>
      <Carousel dots autoplay>
        {carouselItems.map((item, index) => (
          <div key={index} style={{ height: '400px' }}>
            <img src={item.image} alt={`Slide ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default TestCarousel;