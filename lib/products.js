
const catalogue = [
  // GRAPHICS CARDS — 10
  ["rtx-5090","GeForce RTX 5090","NVIDIA","Graphics cards",4499],
  ["rtx-5080","GeForce RTX 5080","NVIDIA","Graphics cards",1999],
  ["rtx-5070-ti","GeForce RTX 5070 Ti","NVIDIA","Graphics cards",1399],
  ["rtx-5070","GeForce RTX 5070","NVIDIA","Graphics cards",1099],
  ["rtx-5060-ti","GeForce RTX 5060 Ti","NVIDIA","Graphics cards",699],
  ["rx-9070-xt","Radeon RX 9070 XT","AMD","Graphics cards",1099],
  ["rx-9070","Radeon RX 9070","AMD","Graphics cards",899],
  ["rx-9060-xt","Radeon RX 9060 XT","AMD","Graphics cards",599],
  ["rtx-4060","GeForce RTX 4060","NVIDIA","Graphics cards",499],
  ["rx-7900-xtx","Radeon RX 7900 XTX","AMD","Graphics cards",1499],

  // PROCESSORS — 8
  ["ryzen-9-9950x","Ryzen 9 9950X","AMD","Processors",999],
  ["ryzen-9-9900x","Ryzen 9 9900X","AMD","Processors",749],
  ["ryzen-7-9800x3d","Ryzen 7 9800X3D","AMD","Processors",849],
  ["ryzen-7-9700x","Ryzen 7 9700X","AMD","Processors",599],
  ["ryzen-5-9600x","Ryzen 5 9600X","AMD","Processors",399],
  ["core-ultra-9","Core Ultra 9","Intel","Processors",899],
  ["core-ultra-7","Core Ultra 7","Intel","Processors",649],
  ["core-ultra-5","Core Ultra 5","Intel","Processors",399],

  // PHONES — 8
  ["iphone-17-pro","iPhone 17 Pro","Apple","Phones",1899],
  ["iphone-17","iPhone 17","Apple","Phones",1499],
  ["iphone-16e","iPhone 16e","Apple","Phones",999],
  ["galaxy-s25-ultra","Galaxy S25 Ultra","Samsung","Phones",2199],
  ["galaxy-s25-plus","Galaxy S25+","Samsung","Phones",1699],
  ["galaxy-s25","Galaxy S25","Samsung","Phones",1399],
  ["pixel-10-pro","Pixel 10 Pro","Google","Phones",1699],
  ["pixel-10","Pixel 10","Google","Phones",1299],

  // LAPTOPS — 8
  ["macbook-air-m4","MacBook Air 13-inch M4","Apple","Laptops",1649],
  ["macbook-pro-m4","MacBook Pro 14-inch M4","Apple","Laptops",2799],
  ["macbook-air-15","MacBook Air 15-inch","Apple","Laptops",1999],
  ["asus-rog-zephyrus","ROG Zephyrus G16","ASUS","Laptops",3499],
  ["asus-tuf-a15","TUF Gaming A15","ASUS","Laptops",1899],
  ["lenovo-legion-7","Legion Pro 7","Lenovo","Laptops",3299],
  ["dell-xps-16","XPS 16","Dell","Laptops",3699],
  ["hp-omen-16","OMEN 16","HP","Laptops",2399],

  // GAMING — 5
  ["ps5-slim","PlayStation 5 Slim","Sony","Gaming",649],
  ["ps5-pro","PlayStation 5 Pro","Sony","Gaming",1199],
  ["xbox-series-x","Xbox Series X","Microsoft","Gaming",799],
  ["xbox-series-s","Xbox Series S","Microsoft","Gaming",499],
  ["switch-2","Nintendo Switch 2","Nintendo","Gaming",699],

  // MONITORS AND TVs — 5
  ["samsung-s95f","Samsung OLED S95F 65-inch","Samsung","Monitors",3299],
  ["lg-oled-c5","LG OLED C5 55-inch","LG","Monitors",2499],
  ["samsung-odyssey-g9","Odyssey OLED G9","Samsung","Monitors",2499],
  ["lg-ultragear-27","UltraGear 27-inch OLED","LG","Monitors",1299],
  ["alienware-aw3423","Alienware 34-inch OLED","Dell","Monitors",1599],

  // AUDIO — 6
  ["sony-wh1000xm6","WH-1000XM6 Headphones","Sony","Audio",549],
  ["airpods-pro-2","AirPods Pro 2","Apple","Audio",399],
  ["airpods-max","AirPods Max","Apple","Audio",899],
  ["bose-qc-ultra","QuietComfort Ultra","Bose","Audio",649],
  ["sennheiser-momentum4","Momentum 4 Wireless","Sennheiser","Audio",499],
  ["sony-ult-wear","ULT Wear Headphones","Sony","Audio",299]
];

// All prices below are illustrative demo data.
// Retailer names are placeholders, not real offers.
export const products = catalogue.map((item, index) => {
  const [id, name, brand, category, price] = item;

  const previous = Math.round(price * (1.02 + (index % 5) * 0.01));
  const low = Math.round(price * 0.92);
  const high = Math.round(price * 1.12);
  const change = Number(
    (((price - previous) / previous) * 100).toFixed(1)
  );

  const stability = index % 3 === 0
    ? "Volatile"
    : index % 3 === 1
      ? "Moderate"
      : "Stable";

  const score = 60 + ((index * 7) % 36);

  const retailers = [
    ["Example Retailer A", price],
    ["Example Retailer B", Math.round(price * 1.03)],
    ["Example Retailer C", Math.round(price * 1.06)]
  ];

  const history = Array.from({ length: 8 }, (_, i) => {
    const variation = 1 + Math.sin((i + index) * 1.4) * 0.035;
    return {
      date: `Week ${i + 1}`,
      price: Math.round(price * variation)
    };
  });

  return {
    id,
    name,
    brand,
    category,
    price,
    previous,
    change,
    stability,
    score,
    low,
    high,
    retailers,
    history,
    note: "Illustrative sample data only. These are not verified retailer prices. Compare actual retailer offers before making a purchase."
  };
});

export const money = n =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0
  }).format(n);

export const findProduct = id =>
  products.find(p => p.id === id);
