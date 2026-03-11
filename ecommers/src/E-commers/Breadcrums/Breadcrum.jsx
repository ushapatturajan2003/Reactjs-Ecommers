import React from 'react'
import './Breadcrm.css';
import arrow_icon from '../../assets/all-products/breadcrum_arrow.png';

const Breadcrum = (props) => {
    const {product}=props;
  return (
    <div className="breadcrum">
      HOME <img src={arrow_icon} alt="" />
      SHOP <img src={arrow_icon} alt="" /> 
      {product.category} <img src={arrow_icon} alt="" />{product.name}
    </div>
  )
}

export default Breadcrum
