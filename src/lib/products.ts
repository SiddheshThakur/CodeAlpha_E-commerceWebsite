import type { Product } from './types'

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Pro Headphones',
    description: 'High-fidelity sound, 40-hour battery life.',
    longDescription:
      'Immerse yourself in pure audio with the Wireless Pro Headphones. Featuring active noise cancellation, a 40-hour battery life, and crystal-clear microphone, these headphones are perfect for music lovers and professionals alike. The plush earcups provide all-day comfort.',
    price: 199.99,
    image: 'https://www.leafstudios.in/cdn/shop/files/1_a43c5e0b-3a47-497d-acec-b4764259b10e_800x.png?v=1750486829',
    'data-ai-hint': 'headphones accessory',
    category: 'Electronics',
    rating: 5,
  },
  {
    id: '2',
    name: 'Classic Urban T-Shirt',
    description: '100% premium cotton, available in 5 colors.',
    longDescription:
      "A wardrobe staple, the Classic Urban T-Shirt is crafted from 100% premium, soft-touch cotton for ultimate comfort. Its timeless design features a crew neck and a modern, tailored fit that's perfect for any casual occasion. Available in black, white, navy, grey, and olive.",
    price: 29.99,
    image: 'https://m.media-amazon.com/images/I/71hjYulB9aL._UY1000_.jpg',
    'data-ai-hint': 'tshirt clothing',
    category: 'Apparel',
    rating: 4,
  },
  {
    id: '3',
    name: 'Smart Fitness Tracker',
    description: 'Track your steps, heart rate, and sleep.',
    longDescription:
      'Achieve your fitness goals with the Smart Fitness Tracker. It monitors your daily activity, including steps taken, calories burned, heart rate, and sleep patterns. Water-resistant and with a 7-day battery life, it is the perfect companion for a healthier lifestyle.',
    price: 79.99,
    image: 'data:image/jpeg;base64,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',
    'data-ai-hint': 'smartwatch technology',
    category: 'Electronics',
    rating: 4,
  },
  {
    id: '4',
    name: 'Leather Crossbody Bag',
    description: 'Genuine leather with multiple compartments.',
    longDescription:
      'Elegant and functional, the Leather Crossbody Bag is made from high-quality genuine leather. It features a spacious main compartment, an internal zip pocket, and an adjustable strap. Perfect for keeping your essentials organized on the go.',
    price: 129.99,
    image: 'https://mahetri.in/cdn/shop/products/Small_leather_crossbody_bag_5.jpg?v=1621568816',
    'data-ai-hint': 'leather bag',
    category: 'Accessories',
    rating: 5,
  },
  {
    id: '5',
    name: 'Performance Running Shoes',
    description: 'Lightweight design with responsive cushioning.',
    longDescription:
      'Experience the ultimate in comfort and performance with our running shoes. The lightweight mesh upper provides breathability, while the responsive foam midsole offers exceptional energy return with every stride. Ideal for road running and gym workouts.',
    price: 149.99,
    image: 'https://assets.asics.com/system/media_libraries/234/file.jpeg',
    'data-ai-hint': 'running shoes',
    category: 'Footwear',
    rating: 5,
  },
  {
    id: '6',
    name: 'Denim Commuter Jacket',
    description: 'Classic style with a modern, flexible fit.',
    longDescription:
      'The Denim Commuter Jacket offers a timeless look with modern functionality. Made from stretch-denim fabric for enhanced mobility and comfort, it features multiple pockets for practicality. A versatile piece for any season.',
    price: 89.99,
    image:
      'https://cdn.shopify.com/s/files/1/0785/1674/8585/files/23rd_Aug_Virgio1515.jpg?v=1743496515&width=480&crop=center',
    'data-ai-hint': 'denim jacket',
    category: 'Apparel',
    rating: 4,
  },
  {
    id: '7',
    name: 'Portable Power Bank',
    description: '20,000mAh capacity with fast charging.',
    longDescription:
      'Never run out of power with this high-capacity portable power bank. With 20,000mAh, it can charge your smartphone multiple times. It features USB-C fast charging and dual ports to charge two devices at once. Compact and travel-friendly.',
    price: 49.99,
    image: 'https://www.ugreenindia.com/cdn/shop/files/51d9z-m-gzl-_ac_sl1500.jpg',
    'data-ai-hint': 'power bank',
    category: 'Electronics',
    rating: 4,
  },
  {
    id: '8',
    name: 'Minimalist Chrono Watch',
    description: 'Stainless steel case and leather strap.',
    longDescription:
      'A timepiece that combines minimalist design with chronograph functionality. The Minimalist Chrono Watch features a polished stainless steel case, a clean dial with three sub-dials, and a supple genuine leather strap. Water-resistant up to 50 meters.',
    price: 249.99,
    image: 'https://rukminim2.flixcart.com/image/704/844/xif0q/watch/o/j/q/-original-imahek25r3qzaznz.jpeg?q=90&crop=false',
    'data-ai-hint': 'watch accessory',
    category: 'Accessories',
    rating: 5,
  },
]
