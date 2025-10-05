import Header from './components/Header';
import Home from './components/Home';
import Features from './components/Features';
import Products from './components/Products';
import Categories from './components/Categories';
import Review from './components/Review';
import Blogs from './components/Blogs';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <Features />
        <Products />
        <Categories />
        <Review />
        <Blogs />
      </main>
      <Footer />
    </>
  );
}

export default App;
