import React, { useContext, useMemo, useState } from 'react'
import './CSS/ShopCategory.css'
import { ShopContext } from '../Context/ShopContext'
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Items/Item'

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'newest', label: 'Newest First' },
]

export const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext)
  const [sortBy, setSortBy] = useState('default')
  const [open, setOpen] = useState(false)

  const products = useMemo(() => {
    const filtered = all_product.filter((item) => item.category === props.category)

    switch (sortBy) {
      case 'price-asc':
        return filtered.sort((a, b) => Number(a.new_price) - Number(b.new_price))
      case 'price-desc':
        return filtered.sort((a, b) => Number(b.new_price) - Number(a.new_price))
      case 'name-asc':
        return filtered.sort((a, b) => a.name.localeCompare(b.name))
      case 'newest':
        return filtered.sort((a, b) => b.id - a.id)
      default:
        return filtered
    }
  }, [all_product, props.category, sortBy])

  const currentLabel = sortOptions.find((opt) => opt.value === sortBy).label

  return (
    <div className='shop-category'>
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing {products.length}</span> products
        </p>
        <div className="shopcategory-sort" onClick={() => setOpen((prev) => !prev)}>
          Sort by: <b>{currentLabel}</b> <img src={dropdown_icon} alt="" />
          {open && (
            <ul className="shopcategory-sort-menu">
              {sortOptions.map((opt) => (
                <li
                  key={opt.value}
                  className={opt.value === sortBy ? 'active' : ''}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSortBy(opt.value)
                    setOpen(false)
                  }}
                >
                  {opt.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="shopcategory-products">
        {products.map((item) => (
          <Item key={item.id} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
        ))}
      </div>
    </div>
  )
}