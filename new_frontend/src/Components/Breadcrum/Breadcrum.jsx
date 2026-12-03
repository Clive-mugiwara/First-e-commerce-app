import React from 'react'
import './Breadcrum.css'
import {Link} from 'react-router-dom'
import arrow_icon from '../Assets/breadcrum_arrow.png'

export const Breadcrum = (props) => {
  const {product} = props;
  return (
    <div className="breadcrum">
      <Link to="/">SHOP</Link> <img src={arrow_icon} alt="" />{" "}
      <Link to={`/${product.category.toLowerCase()}`}>{product.category}</Link>{" "}
      <img src={arrow_icon} alt="" /> {product.name}
    </div>
  );
}
