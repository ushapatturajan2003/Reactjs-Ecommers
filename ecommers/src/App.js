import './App.css';
import Navbar from './E-commers/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ShopCategory from './E-commers/ShopCategory';
import Product from './E-commers/Product';
import LoginSignup from './E-commers/LoginSignup';
import Shop from './E-commers/Shop';
import Cart from './E-commers/Cart';
import Footer from './E-commers/Footer/Footer';
import men_banner from './assets/all-products/banner_mens.png';
import women_banner from './assets/all-products/banner_women.png';
import kids_banner from './assets/all-products/banner_kids.png';
import ShopContextProvider from './E-commers/ShopContext/ShopContext';



function App() {
  return (
    <div className="App">

      <ShopContextProvider>
      <BrowserRouter>
        <Navbar/>
        <Routes>

          <Route path='/' element={<Shop/>}/>
          <Route path='/mens' element={<ShopCategory banner={men_banner} category='mens'/>}/>
          <Route path='/women' element={<ShopCategory banner={women_banner} category='women'/>}/>
          <Route path='/kids' element={<ShopCategory banner={kids_banner} category='kids'/>}/>
          <Route path='/product/:productId' element={<Product/>}/>
          

          <Route path='/cart' element={<Cart/>}/>
          <Route path='/login' element={<LoginSignup/>}/>

        </Routes>
        <Footer/>
      </BrowserRouter>
      </ShopContextProvider>

    
    </div>
  );
}

export default App;
