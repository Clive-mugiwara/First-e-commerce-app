import React, { useState } from 'react'
import './AddProduct.css'
import upload_area from '../../assets/upload image icon.png'
import { toast } from 'react-toastify'

const AddProduct = ({ token }) => {

    const [image, setImage] = useState(false);
    const [productDetails, setProductDetails] = useState({
        name: "",
        image: "",
        category: "Rings",
        new_price: "",
        old_price: "",
    })

    const imageHandler = (e) => {
        setImage(e.target.files[0]);
    }

    const changeHandler = (e) => {
        setProductDetails({ ...productDetails, [e.target.name]: e.target.value })
    }

    const Add_Product = async () => {
        try {
            if (!image) {
                toast.error("Please select an image");
                return;
            }

            let product = { ...productDetails };

            let formData = new FormData();
            formData.append("product", image);

            const uploadResp = await fetch("http://localhost:4000/upload", {
                method: "POST",
                headers: { Accept: "application/json", token },
                body: formData,
            });
            const responseData = await uploadResp.json();

            if (!responseData.success) {
                toast.error("Image upload failed");
                return;
            }

            product.image = responseData.image_url;

            const resp = await fetch("http://localhost:4000/addproduct", {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    token,
                },
                body: JSON.stringify(product),
            });
            const data = await resp.json();

            if (data.success) {
                toast.success("Product Added");
            } else {
                console.log(data);
                toast.error(data.message || data.errors || "Failed to add product");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    return (
        <div className='addproduct'>
            <div className="addproduct-itemfield">
                <p>Product Title</p>
                <input value={productDetails.name} onChange={changeHandler} type="text" name='name' placeholder='Enter name' />
            </div>
            <div className="addproduct-price">
                <div className="addproduct-itemfield">
                    <p>Price</p>
                    <input value={productDetails.old_price} onChange={changeHandler} type="text" name="old_price" placeholder='Enter Old price' />
                </div>
                <div className="addproduct-itemfield">
                    <p>Offer Price</p>
                    <input value={productDetails.new_price} onChange={changeHandler} type="text" name="new_price" placeholder='Enter New price' />
                </div>
            </div>
            <div className="addproduct-itemfield">
                <p>Product Category</p>
                <select value={productDetails.category} onChange={changeHandler} name="category" className='addproduct-selector'>
                    <option value="Rings">Rings</option>
                    <option value="Anklets">Anklets</option>
                    <option value="Wristwatch">Wristwatch</option>
                    <option value="Others">Others</option>
                </select>
            </div>
            <div className="addproduct-itemfield">
                <label htmlFor='file-input'>
                    <img src={image ? URL.createObjectURL(image) : upload_area} className='addproduct-thumbnail-img' alt="" />
                </label>
                <input onChange={imageHandler} type="file" name='image' id='file-input' hidden />
            </div>
            <button onClick={() => { Add_Product() }} className='addproduct-btn'>Add</button>
        </div>
    )
}

export default AddProduct
