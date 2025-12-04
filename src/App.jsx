import './App.css'

import Card from "./components/Card";

export default function App() {
  const products = [
    {
      title: "iPhone 9",
      img: "https://i5.walmartimages.com/seo/Simple-Mobile-Apple-iPhone-12-64GB-Black-Prepaid-Smartphone-Locked-to-Simple-Mobile_66b2853b-6cb5-4f20-b73a-b60b39b6de44.6b3bf83a920058a47342318925f1dc2b.jpeg",
      desc: "An apple mobile which is nothing like apple",
      price: 477.85,
      oldPrice: 549
    },
    {
      title: "Samsung S22",
      img: "https://cdn.kalvo.com/uploads/img/gallery/samsung-galaxy-s22-ultra-5g-2.jpg",
      desc: "Flagship Samsung phone",
      price: 650,
      oldPrice: 720
    },
    {
    title: "iPhone 14 Pro",
    img: "https://cdn.shortpixel.ai/spai/q_glossy+ret_img+to_webp/mobizil.com/wp-content/uploads/2022/09/Apple-iPhone-14-Pro.jpg",
    desc: "Apple flagship with A16 Bionic chip",
    price: 999,
    oldPrice: 1099
  },
  {
    title: "iPhone SE (2022)",
    img: "https://i.ebayimg.com/images/g/NrwAAeSwNH9o1UL7/s-l400.jpg",
    desc: "Compact iPhone with strong performance",
    price: 429,
    oldPrice: 499
  },
  {
    title: "Samsung Galaxy A54",
    img: "https://cdn.shortpixel.ai/spai/w_1003+q_glossy+ret_img+to_webp/mobizil.com/wp-content/uploads/2023/03/Samsung-Galaxy-A34-5G.jpg",
    desc: "Mid-range phone with vibrant AMOLED display",
    price: 350,
    oldPrice: 399
  },
  {
    title: "Samsung Galaxy S23 Ultra",
    img: "https://pimcdn.sharafdg.com/images/SMS918B_green_1?1730582324",
    desc: "High-end performance with exceptional camera",
    price: 1199,
    oldPrice: 1299
  },
  {
    title: "Xiaomi Redmi Note 12 Pro",
    img: "https://mobiiprice.com/wp-content/uploads/2024/03/Xiaomi-Redmi-Note-12-Pro-Plus.jpg",
    desc: "Affordable phone with powerful battery",
    price: 280,
    oldPrice: 330
  },
  {
    title: "Xiaomi Poco X5 Pro",
    img: "https://tv-it.com/storage/manar-gamal/1-12-2023/poco-x5/poco-x5-pro-12.webp",
    desc: "Great gaming performance for budget users",
    price: 299,
    oldPrice: 350
  },
  {
    title: "Oppo Reno 10",
    img: "https://tv-it.com/storage/shada/mobiles/oppo-reno-10-5g-p6.webp",
    desc: "Balanced phone with smooth camera performance",
    price: 420,
    oldPrice: 480
  },
  {
    title: "Realme 11 Pro+",
    img: "https://mobizil.com/wp-content/uploads/2023/05/Realme-11-Pro-Plus-1.jpg",
    desc: "Excellent design with 200MP camera",
    price: 370,
    oldPrice: 420
  }
  ];

  return (
    <div className="CARD d-flex justify-content-center flex-wrap">
      {products.map((product, index) => (
        <Card
          key={index}
          title={product.title}
          img={product.img}
          desc={product.desc}
          price={product.price}
          oldPrice={product.oldPrice}
        />
      ))}
    </div>
  );
}
