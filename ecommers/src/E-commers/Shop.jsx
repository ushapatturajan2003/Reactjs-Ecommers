import Hero from './Hero'
import Popular from '../Popular/Popular'
import Offers  from '../Offers/Offers';
import NewCollection from '../New-collection/NewCollection'
import NewsLetter from './NewsLetter/NewsLetter'

const Shop = () => {
  return (
    <div>
      <Hero/>
      <Popular/>
      <Offers/>
      <NewCollection/>
      <NewsLetter/>
    </div>
  )
}

export default Shop
