import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import Header from "../components/Header";
import Home from "../page/Home";
import Painel from "../page/Painel";
import Produts from "../page/Produts";
import Footer from "../components/Footer";
import CartPage from "../page/myCart";
import CheckoutPage from "../page/FinishPage";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });

    AOS.refresh();
  }, []);
  
  return (
    <>
      <BrowserRouter>
        <Header />
         <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/painel" element={<Painel />} />
          <Route path="/produts/:id" element={<Produts />} />
          <Route path="/carrinho" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage/>}/>
         </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;