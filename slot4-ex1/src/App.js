import 'bootstrap/dist/css/bootstrap.min.css';
import HeroCarousel from './components/HeroCarousel';
import PizzaList from './components/PizzaList';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <HeroCarousel />

      <div className="container">
        <PizzaList />
      </div>

      <Footer
        myProfile={{
          avatar: '/images/ltb.jpg',
          name: 'Tra LTB',
          email: 'traltb@fe.edu.vn',
        }}
      />
    </>
  );
}

export default App;
