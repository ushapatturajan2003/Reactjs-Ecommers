import React from 'react'
import './Offers.css'
import exclusive_img from '../assets/all-products/exclusive_img.png'

export const Offers = () => {
  return (
    <div className='Offers'>
        <div className="offers-left">
            <h1>Exclusive</h1>
            <h1>Offers for you</h1>
            <p>ONLY ON BEST SELLER PROUCT</p>
        </div>
        <div className="offers-right">
            <img src={exclusive_img} alt="" />
        </div>
       </div>
  )
}
export default Offers 
