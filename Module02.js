const products = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    brand: "Sony",
    price: 129.99,
    shop: "TechWorld",
  },
  {
    name: "Running Shoes",
    category: "Sportswear",
    brand: "Nike",
    price: 89.5,
    shop: "SportZone",
  },
  {
    name: "Organic Green Tea",
    category: "Groceries",
    brand: "Twinings",
    price: 12.99,
    shop: "FreshMart",
  },
  {
    name: "Bluetooth Speaker",
    category: "Electronics",
    brand: "JBL",
    price: 59.0,
    shop: "SoundHub",
  },
  {
    name: "Leather Wallet",
    category: "Accessories",
    brand: "Fossil",
    price: 49.99,
    shop: "StyleCorner",
  },
  {
    name: "Cotton T-Shirt",
    category: "Clothing",
    brand: "H&M",
    price: 15.99,
    shop: "UrbanStyle",
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    brand: "Apple",
    price: 399.99,
    shop: "iStore",
  },
  {
    name: "Espresso Coffee Maker",
    category: "Home Appliances",
    brand: "DeLonghi",
    price: 249.0,
    shop: "HomeEssentials",
  },
  {
    name: "Gaming Mouse",
    category: "Computers",
    brand: "Logitech",
    price: 39.99,
    shop: "GamerZone",
  },
  {
    name: "Yoga Mat",
    category: "Fitness",
    brand: "Lululemon",
    price: 45.0,
    shop: "FitLife",
  },
];

const topElectronicsProducts = products
  .filter((item) => item.category === "Electronics")
  .sort((a, b) => b.price - a.price)
  .slice(0, 2)
  .map((item) => {
    return { name: item.name };
  });
console.log(topElectronicsProducts);
