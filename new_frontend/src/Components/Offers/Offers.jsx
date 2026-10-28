import React, { useEffect, useState } from 'react'
import './Offers.css'
import { Link } from 'react-router-dom'

export const Offers = () => {

  const [offerProduct, setOfferProduct] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/offers')
      .then((response) => response.json())
      .then((data) => setOfferProduct(data))
      .catch((error) => console.log(error))
  }, [])

  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers For You</h1>
        <p>ONLY ON BEST SELLERS PRODUCT</p>
        <Link to="/watches">
          <button>Check Now</button>
        </Link>
      </div>
      <div className="offers-right">
        {offerProduct && (
          <img src={offerProduct.image} alt={offerProduct.name} />
        )}
      </div>
    </div>
  );
}