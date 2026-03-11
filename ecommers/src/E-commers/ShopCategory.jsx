import React, { useContext } from 'react'
import { ShopContext } from './ShopContext/ShopContext'
import './ShopCategory.css'
import Item from './Item/Item';


const ShopCategory = (props) => {
  const{All_Products}=useContext(ShopContext);
console.log("Current Category:", props.category);
  console.log("Filtered Data:", All_Products.filter(item => item.category === props.category));

  return (
    <div className='shop-category'>
      <div className="shopcategory-banner-container">
        <div className="banner-left">
          <h1>FLAT 50% OFF</h1>
          <p><span>12 Hours 20 Mins</span></p>
         
        </div>
        <div className="banner-right">
          <img src={props.banner} alt="Banner" />
        </div>
      </div>
      <div className='shopcategory-indextSort'>
        <p>
          <span>Showing 1-12</span>out of 36 products
        </p>
        
      </div>

      <div className="shopcategory-products">
        {All_Products.map((item,i)=>{
           if(props.category===item.category){
            return <Item key={i} id={item.id} name={item.name}  image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            
          }
            else {
              return null;
           
           }
        })}
      </div>
     
    </div>

  )
}

export default ShopCategory
