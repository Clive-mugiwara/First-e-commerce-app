import React from 'react'
import './Item.css'
import { Link, Links } from 'react-router-dom'

export const Item = (props) => {
  return (
    <div className='item'>
        <Link to={`/product/${props.id}`}><img onClick={() => window.scrollTo(0,0)} src={props.image} alt="" /></Link>
        <p>{props.name}</p>
        <div className="item-prices">
            <div className="item-price-new">
                GH₵{props.new_price}
            </div>
            <div className="item-price-old">
                GH₵{props.old_price}
            </div>
        </div>
    </div>
  )
}

export default Item;
