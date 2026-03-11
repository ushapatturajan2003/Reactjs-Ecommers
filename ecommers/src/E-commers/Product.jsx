import React, { useContext } from 'react'
import { ShopContext } from './ShopContext/ShopContext'
import { useParams } from 'react-router-dom'
import Breadcrum from './Breadcrums/Breadcrum'
import ProductDisplay from './ProductDisplay/ProductDisplay';
import DiscriptionBox from './DiscriptionBox/DiscriptionBox';
import RelativeProduct from './RelativeProduct/RelativeProduct';



const Product = () => {
  const { All_Products } = useContext(ShopContext);
  const { productId } = useParams();

  const product = All_Products.find(
    (e) => e.id === Number(productId)
  );

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product}/>
      <DiscriptionBox/>
      <RelativeProduct/>
     
     
    </div>
  );
};

export default Product
