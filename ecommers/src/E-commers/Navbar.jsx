import React, { useState ,useContext} from 'react'
import './Navbar.css';
import logo from '../assets/all-products/logo.png';
import card from '../assets/all-products/card.png';
import { Link } from 'react-router-dom';
import { ShopContext } from './ShopContext/ShopContext';

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const {getTotalCartItems}=useContext(ShopContext);

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <img src={logo} alt="" />
        <p>SHOPPER</p>
      </div>

      <ul className='nav-menu'>
        <li onClick={() => setMenu("shop")}><Link style={{textDecoration:'none'}} to='/'>Shop</Link>{menu === "shop" && <hr />}</li>

        <li onClick={() => setMenu("mens")}><Link style={{textDecoration:'none'}} to='/mens'>Men</Link>{menu === "mens" && <hr />} </li>

        <li onClick={() => setMenu("women")}><Link style={{textDecoration:'none'}}  to='/women'>Women</Link>{menu === "women" && <hr />}</li>

        <li onClick={() => setMenu("kids")}><Link  style={{textDecoration:'none'}} to='/kids'>Kids</Link>{menu === "kids" && <hr />}</li>

        <div className='nav-login-card'>
          <Link to='/login'><button>Login</button></Link>
           <Link to='/cart'><img src={card} alt="" /></Link> 
          <div className='nav-card-count'>{getTotalCartItems()}</div>
        </div>
      </ul>
    </div>
  )
}

export default Navbar;
