function Footer() {
  return (
    <section className="footer">
      <div className="box-container">
        <div className="box">
          <h3>Grocery <i className="fas fa-shopping-basket"></i></h3>
          <p>Hello my name is Kaushalendra Kumar. I made this website for practice purpose only, I hope you all enjoy this project.</p>
          <div className="share">
            <a href="#" className="fab fa-facebook-f"></a>
            <a href="#" className="fab fa-twitter"></a>
            <a href="#" className="fab fa-instagram"></a>
            <a href="#" className="fab fa-linkedin"></a>
          </div>
        </div>
        <div className="box">
          <h3>contact info</h3>
          <a href="#" className="links"><i className="fas fa-phone"></i> +91 8853455765 </a>
          <a href="#" className="links"><i className="fas fa-phone"></i> +91 9140026484 </a>
          <a href="mailto:kapilyadav001144@gmail.com" className="links"><i className="fas fa-envelope"></i> kapilyadav001144@gmail.com </a>
          <a href="#" className="links"><i className="fas fa-map-marker-alt"></i> Greater Noida, india - 201306 </a>
        </div>
        <div className="box">
          <h3>quick links</h3>
          <a href="#" className="links"><i className="fas fa-arrow-right"></i> home </a>
          <a href="#" className="links"><i className="fas fa-arrow-right"></i> features </a>
          <a href="#" className="links"><i className="fas fa-arrow-right"></i> products </a>
          <a href="#" className="links"><i className="fas fa-arrow-right"></i> categories </a>
        </div>
        <div className="box">
          <h3>newsletter</h3>
          <p>subscribe for latest updates</p>
          <input type="email" placeholder="your email" className="email" />
          <input type="submit" value="subscribe" className="btn" />
          <img src="/src/assets/images/onlinepay.png" className="payment-img" alt="payments" />
        </div>
      </div>
      <div className="credit">created by <span>Kaushlendra</span> | all rights reserved</div>
    </section>
  );
}

export default Footer;
