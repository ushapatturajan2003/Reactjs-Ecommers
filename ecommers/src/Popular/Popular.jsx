import React from 'react'
import './Popular.css';
import dataProduct from "../assets/all-products/data";
import Item from '../E-commers/Item/Item';


const Popular = () => {
  return (
    <div className='popular'>
        <h1>POPULAR IN WOMEN</h1>    
        <hr />
        <div className='popular-item'>
            {dataProduct.map((item,i)=>{
                return<Item key={i} id={item.id} name={item.name} discription={item.name}  image={item.image} new_price={item.new_price} old_price={item.old_price} />
                })}
            </div>  
    </div>
  )
}

export default Popular
