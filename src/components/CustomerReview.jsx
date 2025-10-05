import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

function CustomerReview() {
  const reviews = [
    { img: 'men.png', name: 'john', text: 'Very good website. All the stuff on this website is absolutely great. You all can buy your stuff from here.' },
    { img: 'woman.png', name: 'Juliyana', text: 'Very good website. All the stuff on this website is absolutely great. You all can buy your stuff from here.' },
    { img: 'man.png', name: 'Jonathon', text: 'Very good website. All the stuff on this website is absolutely great. You all can buy your stuff from here.' },
    { img: 'women.png', name: 'Oliveya', text: 'Very good website. All the stuff on this website is absolutely great. You all can buy your stuff from here.' },
  ];

  return (
    <section className="review" id="review">
      <h1 className="heading">customer's <span>review</span></h1>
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
        className="review-slider"
      >
        {reviews.map(({ img, name, text }, idx) => (
          <SwiperSlide key={idx}>
            <div className="box">
              <img src={`/src/assets/images/${img}`} alt={name} />
              <p>{text}</p>
              <h3>{name}</h3>
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default CustomerReview;
