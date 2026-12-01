import React, { useEffect, useState } from 'react'
import './ListProduct.css'
import cross_icon from '../../assets/cart_cross_icon.png'
import { toast } from 'react-toastify'

const ListProduct = ({ token }) => {

    const [allproducts, setAllProducts] = useState([]);

    const fetchInfo = async () => {
        await fetch('http://localhost:4000/allproducts')
            .then((res) => res.json())
            .then((data) => { setAllProducts(data) });
    }

    useEffect(() => {
        fetchInfo();
    }, [])

    const remove_product = async (id) => {
        try {
            const response = await fetch('http://localhost:4000/removeproduct', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    token,   // must match the header name your adminAuth reads
                },
                body: JSON.stringify({ id: id })
            })

            if (!response.ok) {
                const data = await response.json().catch(() => ({}))
                toast.error(data.message || data.errors || 'Could not remove product')
                return
            }

            toast.success('Product removed')
            await fetchInfo();
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    return (
        <div className='listproduct'>
            <h1>All Products List</h1>
            <div className="listproduct-format-main">
                <p>Products</p>
                <p>Title</p>
                <p>Old Price</p>
                <p>New Price</p>
                <p>Category</p>
                <p>Remove</p>
            </div>
            <div className="listproduct-allproducts">
                <hr />
                {allproducts.map((product) => {
                    return (
                        <React.Fragment key={product.id}>
                            <div className="listproduct-format-main listproduct-format">
                                <img src={product.image} alt="" className="listproduct-product-icon" />
                                <p>{product.name}</p>
                                <p>GH₵{product.old_price}</p>
                                <p>GH₵{product.new_price}</p>
                                <p>{product.category}</p>
                                <img onClick={() => { remove_product(product.id) }} className='listproduct-remove-icon' src={cross_icon} alt="" />
                            </div>
                            <hr />
                        </React.Fragment>
                    )
                })}
            </div>
        </div>
    )
}

export default ListProduct