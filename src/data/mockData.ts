// Mock data for Kasumba Coffee Shop
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'food' | 'beverage' | 'dessert';
  image: string;
  featured?: boolean;
  available: boolean;
}

export interface CoffeeBean {
  id: string;
  name: string;
  origin: string;
  roast: 'light' | 'medium' | 'dark';
  description: string;
  price: number;
  weight: string;
  image: string;
  available: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  products: Product[];
}

export const coffeeBeans: CoffeeBean[] = [
  {
    id: '1',
    name: 'Ethiopian Yirgacheffe',
    origin: 'Ethiopia',
    roast: 'light',
    description: 'Bright and floral with notes of bergamot and jasmine. Perfect for pour-over brewing.',
    price: 45000,
    weight: '250g',
    image: '/images/coffee-ethiopian.jpg',
    available: true
  },
  {
    id: '2',
    name: 'Colombian Supremo',
    origin: 'Colombia',
    roast: 'medium',
    description: 'Well-balanced with chocolate and nutty undertones. Great for espresso and drip coffee.',
    price: 42000,
    weight: '250g',
    image: '/images/coffee-colombian.jpg',
    available: true
  },
  {
    id: '3',
    name: 'Sumatra Mandheling',
    origin: 'Indonesia',
    roast: 'dark',
    description: 'Full-bodied with earthy and herbal notes. Perfect for those who love bold flavors.',
    price: 48000,
    weight: '250g',
    image: '/images/coffee-sumatra.jpg',
    available: true
  }
];

export const menuCategories: MenuCategory[] = [
  {
    id: 'coffee',
    name: 'Coffee',
    description: 'Freshly brewed coffee made with premium beans',
    products: [
      {
        id: '1',
        name: 'Americano',
        description: 'Rich espresso with hot water for a clean, bold taste',
        price: 25000,
        category: 'coffee',
        image: '/images/americano.jpg',
        featured: true,
        available: true
      },
      {
        id: '2',
        name: 'Cappuccino',
        description: 'Perfect balance of espresso, steamed milk, and foam',
        price: 30000,
        category: 'coffee',
        image: '/images/cappuccino.jpg',
        featured: true,
        available: true
      },
      {
        id: '3',
        name: 'Latte',
        description: 'Smooth espresso with steamed milk and a light layer of foam',
        price: 32000,
        category: 'coffee',
        image: '/images/latte.jpg',
        featured: true,
        available: true
      },
      {
        id: '4',
        name: 'Mocha',
        description: 'Rich chocolate combined with espresso and steamed milk',
        price: 35000,
        category: 'coffee',
        image: '/images/mocha.jpg',
        available: true
      },
      {
        id: '5',
        name: 'Cold Brew',
        description: 'Smooth, refreshing cold-brewed coffee served over ice',
        price: 28000,
        category: 'coffee',
        image: '/images/cold-brew.jpg',
        available: true
      }
    ]
  },
  {
    id: 'food',
    name: 'Food',
    description: 'Delicious meals and snacks to complement your coffee',
    products: [
      {
        id: '6',
        name: 'Avocado Toast',
        description: 'Smashed avocado on artisan bread with cherry tomatoes and herbs',
        price: 45000,
        category: 'food',
        image: '/images/avocado-toast.jpg',
        featured: true,
        available: true
      },
      {
        id: '7',
        name: 'Croissant Sandwich',
        description: 'Buttery croissant filled with ham, cheese, and fresh vegetables',
        price: 38000,
        category: 'food',
        image: '/images/croissant-sandwich.jpg',
        available: true
      },
      {
        id: '8',
        name: 'Quiche Lorraine',
        description: 'Classic French quiche with bacon, cheese, and herbs',
        price: 42000,
        category: 'food',
        image: '/images/quiche.jpg',
        available: true
      }
    ]
  },
  {
    id: 'beverage',
    name: 'Other Beverages',
    description: 'Non-coffee drinks and specialty beverages',
    products: [
      {
        id: '9',
        name: 'Matcha Latte',
        description: 'Premium matcha powder with steamed milk and honey',
        price: 30000,
        category: 'beverage',
        image: '/images/matcha-latte.jpg',
        available: true
      },
      {
        id: '10',
        name: 'Chai Latte',
        description: 'Spiced tea blend with steamed milk and aromatic spices',
        price: 28000,
        category: 'beverage',
        image: '/images/chai-latte.jpg',
        available: true
      },
      {
        id: '11',
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed orange juice served chilled',
        price: 20000,
        category: 'beverage',
        image: '/images/orange-juice.jpg',
        available: true
      }
    ]
  },
  {
    id: 'dessert',
    name: 'Desserts',
    description: 'Sweet treats to end your meal perfectly',
    products: [
      {
        id: '12',
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
        price: 35000,
        category: 'dessert',
        image: '/images/tiramisu.jpg',
        featured: true,
        available: true
      },
      {
        id: '13',
        name: 'Chocolate Cake',
        description: 'Rich chocolate cake with chocolate ganache and fresh berries',
        price: 30000,
        category: 'dessert',
        image: '/images/chocolate-cake.jpg',
        available: true
      },
      {
        id: '14',
        name: 'Cheesecake',
        description: 'Creamy New York style cheesecake with berry compote',
        price: 32000,
        category: 'dessert',
        image: '/images/cheesecake.jpg',
        available: true
      }
    ]
  }
];

export const featuredProducts = menuCategories
  .flatMap(category => category.products)
  .filter(product => product.featured);

export const allProducts = menuCategories.flatMap(category => category.products);

// Content data for the website
export const siteContent = {
  hero: {
    title: 'Welcome to Kasumba Coffee',
    subtitle: 'Where every cup tells a story',
    description: 'Experience the perfect blend of tradition and innovation in every sip. Our carefully selected beans and expert brewing techniques create exceptional coffee moments.',
    ctaText: 'Explore Our Menu',
    backgroundImage: '/images/hero-coffee.jpg'
  },
  about: {
    title: 'Our Story',
    description: 'Kasumba Coffee was born from a passion for exceptional coffee and a desire to create a welcoming space for coffee lovers. We source our beans directly from sustainable farms and roast them to perfection in-house.',
    values: [
      {
        title: 'Quality',
        description: 'We use only the finest beans and maintain the highest standards in every cup.'
      },
      {
        title: 'Sustainability',
        description: 'We partner with ethical suppliers and support sustainable farming practices.'
      },
      {
        title: 'Community',
        description: 'We believe coffee brings people together and creates meaningful connections.'
      }
    ]
  },
  location: {
    address: 'Jl. Sudirman No. 123, Jakarta Selatan',
    phone: '+62 21 1234 5678',
    email: 'hello@kasumbacoffee.com',
    hours: {
      weekdays: '07:00 - 22:00',
      weekends: '08:00 - 23:00'
    }
  },
  social: {
    instagram: 'https://www.instagram.com/kasumbacoffee/',
    facebook: 'https://www.facebook.com/kasumbacoffee',
    twitter: 'https://www.twitter.com/kasumbacoffee'
  }
};
