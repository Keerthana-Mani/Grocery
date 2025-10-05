import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

function Products() {
  const productData = [
    { img: 'orange.png', name: 'fresh orange', price: '$4.99/- - 10.99/-' },
    { img: 'red-onion-white-table.png', name: 'fresh onion', price: '$4.99/- - 10.99/-' },
    { img: 'chicken.png', name: 'fresh meat', price: '$4.99/- - 10.99/-' },
    { img: 'cabbage.png', name: 'fresh cabbage', price: '$4.99/- - 10.99/-' },
    { img: 'potatoes.png', name: 'fresh potato', price: '$4.99/- - 10.99/-' },
    { img: 'appetite-1238256_1280.png', name: 'fresh avocado', price: '$4.99/- - 10.99/-' },
    { img: 'carrots.png', name: 'fresh carrot', price: '$4.99/- - 10.99/-' },
    { img: 'lemon.png', name: 'green lemon', price: '$4.99/- - 10.99/-' },
  ];

  return (
    <section className="products" id="products">
      <h1 className="heading">our <span>products</span></h1>
      <Swiper
        loop={true}
        spaceBetween={20}
        autoplay={{ delay: 7500, disableOnInteraction: false }}
        centeredSlides={true}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1020: { slidesPerView: 3 }
        }}
        className="product-slider"
      >
        {productData.map(({ img, name, price }, index) => (
          <SwiperSlide key={index}>
            <div className="box">
              <img src={`/src/assets/images/${img}`} alt={name} />
              <h3>{name}</h3>
              <div className="price">{price}</div>
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
              <a href="#" className="btn">add to cart</a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Products;
