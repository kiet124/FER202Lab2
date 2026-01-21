import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PizzaList from "./components/PizzaList";
import NavbarSearch from "./components/NavbarSearch";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <NavbarSearch />

      <Routes>
        <Route path="/" element={<PizzaList />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer
        myProfile={{
          avatar: "/images/itb.jpg",
          name: "Tra Lib",
          email: "tralib@fe.edu.vn",
        }}
      />
    </Router>
  );
}

export default App;
