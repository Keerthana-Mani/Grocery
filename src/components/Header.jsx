import { useState } from 'react';
import { FaShoppingBasket, FaBars, FaSearch, FaShoppingCart, FaUser, FaTrash } from 'react-icons/fa';

function Header() {
  const [active, setActive] = useState({
    search: false,
    cart: false,
    login: false,
    navbar: false,
  });

  const handleToggle = (type) => {
    setActive(prev => ({
      search: type === 'search' ? !prev.search : false,
      cart: type === 'cart' ? !prev.cart : false,
      login: type === 'login' ? !prev.login : false,
      navbar: type === 'navbar' ? !prev.navbar : false,
    }));
  };

  return (
    <header className="header">
      <a href="#" className="logo"><FaShoppingBasket /> Grocery</a>
      <nav className={`navbar${active.navbar ? ' active' : ''}`}>
        <a href="#home">home</a>
        <a href="#features">features</a>
        <a href="#products">products</a>
        <a href="#categories">categories</a>
        <a href="#review">review</a>
        <a href="#blogs">blogs</a>
      </nav>
      <div className="icons">
        <div className="fas fa-bars" id="menu-btn" onClick={() => handleToggle('navbar')}><FaBars /></div>
        <div className="fas fa-search" id="search-btn" onClick={() => handleToggle('search')}><FaSearch /></div>
        <div className="fas fa-shopping-cart" id="cart-btn" onClick={() => handleToggle('cart')}><FaShoppingCart /></div>
        <div className="fas fa-user" id="login-btn" onClick={() => handleToggle('login')}><FaUser /></div>
      </div>
      <form className={`search-form${active.search ? ' active' : ''}`}>
        <input type="search" id="search-box" placeholder="search here..." />
        <label htmlFor="search-box" className="fas fa-search"><FaSearch /></label>
      </form>
      <div className={`shopping-cart${active.cart ? ' active' : ''}`}>
        <div className="box">
          <FaTrash className="fa-trash" />
          <img src="/src/assets/images/watermelon-slice.png" alt="" />
          <div className="content">
            <h3>watermelon</h3>
            <span className="price">$4.99/-</span>
            <span className="quantity">qty : 1</span>
          </div>
        </div>
        <div className="box">
          <FaTrash className="fa-trash" />
          <img src="/src/assets/images/red-onion-white-table.png" alt="" />
          <div className="content">
            <h3>onion</h3>
            <span className="price">$4.99/-</span>
            <span className="quantity">qty : 1</span>
          </div>
        </div>
        <div className="box">
          <FaTrash className="fa-trash" />
          <img src="/src/assets/images/chicken.png" alt="" />
          <div className="content">
            <h3>chicken</h3>
            <span className="price">$4.99/-</span>
            <span className="quantity">qty : 1</span>
          </div>
        </div>
        <div className="total">total : $19.69/-</div>
        <a href="#" className="btn">checkout</a>
      </div>
      <form className={`login-form${active.login ? ' active' : ''}`}>
        <h3>login now</h3>
        <input type="email" placeholder="your email" className="box" />
        <input type="password" placeholder="your password" className="box" />
        <p>forget your password <a href="#">click here</a></p>
        <p>don't have an account <a href="#">create now</a></p>
        <input type="submit" value="login now" className="btn" />
      </form>
    </header>
  );
}
export default Header;
