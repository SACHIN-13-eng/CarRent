import Navbar from "./component/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Details from "./pages/Details";
import Vehicles from "./pages/Vehicles";
import Footer from "./component/footer/Footer";
import FAQAccordion from "./component/FAQAccordion";
import BookForm from "./component/BookForm";
import HeroSection from "./component/HeroSection";
import ScrollToTop from "./component/ScrollToTop";
import Blog from "./component/blog";
import BlogDetail from "./component/BlogDetail";

function App() {
  return (
    <>
     <ScrollToTop/>
      <div className="relative container mx-auto">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact-us" element={<ContactUs />} />
          {/* <Route path="/details" element={<Details />} /> */}
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicles/detail/:id" element={<Details />} />
          <Route path="/faq" element={<FAQAccordion />} />
          <Route path="/booking" element={<HeroSection />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
