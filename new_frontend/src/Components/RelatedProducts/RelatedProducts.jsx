import React, { useContext, useMemo } from 'react'
import './RelatedProducts.css'
import { useParams } from 'react-router-dom'
import { ShopContext } from "../../Context/ShopContext";
import Item from '../Items/Item'

const shuffle = (array) => {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const RelatedProducts = () => {
  const { all_product } = useContext(ShopContext)
  const { productId } = useParams()

  const randomProducts = useMemo(() => {
    const others = all_product.filter((item) => item.id !== Number(productId))
    return shuffle(others).slice(0, 4)
  }, [all_product, productId])

  return (
    <div className='relatedproducts'>
        <h1>Related Products</h1>
        <hr />
        <div className="relatedproducts-item">
            {randomProducts.map((item) => {
                return <Item key={item.id} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            })}
        </div>
    </div>
  )
}