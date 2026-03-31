export const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 7999,
    description: '最新款iPhone，搭载A17 Pro芯片，支持USB-C接口',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPhone%2015%20Pro%20smartphone%20product%20image%20white%20background&image_size=square',
    category: '手机'
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    price: 9499,
    description: '轻薄便携，搭载M3芯片，续航长达18小时',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Air%20M3%20laptop%20product%20image%20white%20background&image_size=square',
    category: '电脑'
  },
  {
    id: 3,
    name: 'AirPods Pro 2',
    price: 1899,
    description: '主动降噪，空间音频，续航长达6小时',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AirPods%20Pro%202%20earbuds%20product%20image%20white%20background&image_size=square',
    category: '耳机'
  },
  {
    id: 4,
    name: 'iPad Pro 12.9',
    price: 8999,
    description: '搭载M2芯片，Liquid Retina XDR显示屏',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPad%20Pro%2012.9%20tablet%20product%20image%20white%20background&image_size=square',
    category: '平板'
  },
  {
    id: 5,
    name: 'Apple Watch Series 9',
    price: 2999,
    description: '全天候视网膜显示屏，心率监测，血氧检测',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20Watch%20Series%209%20smartwatch%20product%20image%20white%20background&image_size=square',
    category: '手表'
  },
  {
    id: 6,
    name: 'iMac 24',
    price: 8999,
    description: '24英寸4.5K视网膜显示屏，搭载M1芯片',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iMac%2024%20all-in-one%20computer%20product%20image%20white%20background&image_size=square',
    category: '电脑'
  }
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 300);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = products.find(p => p.id === parseInt(id));
      resolve(product);
    }, 300);
  });
};

export const getProductsByCategory = (category) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filteredProducts = products.filter(p => p.category === category);
      resolve(filteredProducts);
    }, 300);
  });
};