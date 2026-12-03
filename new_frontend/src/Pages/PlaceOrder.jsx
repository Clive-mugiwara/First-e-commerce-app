import React, { useContext, useState } from 'react'
import Title from '../Components/Title'
import './CSS/PlaceOrder.css'
import { ShopContext } from '../Context/ShopContext';
import paystack_img from '../assets/paystack-img2.png'
import CartTotal from '../Components/CartTotal';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';


const backendUrl = import.meta.env.VITE_BACKEND_URL;
// const backendUrl = import.meta.env.N_BACKEND_URL;

const PlaceOrder = () => {

  const [method,setMethod] = useState('paystack');
  const {token,cartItems,setCartItems,navigate,getTotalCartAmount,all_product} = useContext(ShopContext);
  const [formData,setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    town:'',
    zipcode:'',
    country:'',
    phone:''
  })

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData(data => ({...data,[name]:value}))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    // Must be logged in to place an order
    if (!token) {
      toast.info('Please log in to place an order')
      navigate('/login')
      return
    }

    try {

      let orderItems = []
      
      for (const items in cartItems) {
        if (cartItems[items] > 0) {
          const itemInfo = structuredClone(
            all_product.find((product) => product.id === Number(items)));
          if (itemInfo) {
            itemInfo.quantity = cartItems[items];
            orderItems.push(itemInfo);
          }
        }
      }
      
      let orderData = {
        address: formData,
        items: orderItems,
        amount: getTotalCartAmount()
      }

      switch(method) {

        //Api calls for cod
        case 'cod':
          const response = await axios.post(backendUrl + '/api/order/place',orderData,{headers:{'auth-token': token}})
          console.log(response.data);
          if (response.data.success) {
            setCartItems({});
            navigate(
              `/order-status?status=success&orderId=${response.data.orderId}`,
            );
          } else {
            navigate(
              `/order-status?status=failed&message=${encodeURIComponent(response.data.message)}`,
            );
          }
          break;

        case 'paystack':
          const responsePaystack = await axios.post(backendUrl + '/api/order/paystack',orderData,{headers:{'auth-token': token}})
          if (responsePaystack.data.success) {
            window.location.replace(responsePaystack.data.authorization_url)
          } else {
            toast.error(responsePaystack.data.message)
          }

          break;

        default:
          break;
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
      
    }
  }

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col lg:flex-row justify-between gap-8 pt-6 sm:pt-14 px-4 sm:px-8 lg:px-14 min-h-[80vh] border-t"
    >
      {/* ----------- Left Side: Delivery Information ---------- */}
      <div className="flex flex-col gap-4 w-full lg:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-2 sm:my-3">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            required
            onChange={onChangeHandler}
            name="firstName"
            value={formData.firstName}
            className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
            type="text"
            placeholder="First name"
          />
          <input
            required
            onChange={onChangeHandler}
            name="lastName"
            value={formData.lastName}
            className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
            type="text"
            placeholder="Last name"
          />
        </div>

        <input
          required
          onChange={onChangeHandler}
          name="email"
          value={formData.email}
          className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
          type="email"
          placeholder="Email Address"
        />
        <input
          required
          onChange={onChangeHandler}
          name="street"
          value={formData.street}
          className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
          type="text"
          placeholder="Street"
        />

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            required
            onChange={onChangeHandler}
            name="city"
            value={formData.city}
            className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
            type="text"
            placeholder="City"
          />
          <input
            required
            onChange={onChangeHandler}
            name="town"
            value={formData.town}
            className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
            type="text"
            placeholder="Town"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            required
            onChange={onChangeHandler}
            name="zipcode"
            value={formData.zipcode}
            className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
            type="number"
            placeholder="Zipcode"
          />
          <input
            required
            onChange={onChangeHandler}
            name="country"
            value={formData.country}
            className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
            type="text"
            placeholder="Country"
          />
        </div>

        <input
          required
          onChange={onChangeHandler}
          name="phone"
          value={formData.phone}
          className="border border-gray-300 rounded py-2 px-3.5 w-full text-base sm:text-sm"
          type="tel"
          placeholder="Phone"
        />
      </div>

      {/* --------------------- Right Side: Totals & Payment ----------------- */}
      <div className="w-full lg:max-w-[480px] mt-4 lg:mt-8">
        <div className="w-full">
          <CartTotal />
        </div>

        <div className="pt-8">
          <Title text1={"PAYMENT"} text2={"METHOD"} />

          {/* ------ Payment method selection ------------- */}
          <div className="flex gap-3 flex-col sm:flex-row pt-3">
            <div
              onClick={() => setMethod("paystack")}
              className="flex items-center gap-3 border border-gray-300 rounded py-2.5 px-3.5 cursor-pointer flex-1"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === "paystack" ? "bg-green-500 border-green-500" : ""}`}
              ></p>
              <img
                className="paystack-logo"
                src={paystack_img}
                alt="Paystack"
              />
            </div>

            {/* <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 border border-gray-300 rounded py-2.5 px-3.5 cursor-pointer flex-1"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === "cod" ? "bg-green-500 border-green-500" : ""}`}
              ></p>
              <p className="text-gray-600 text-sm font-medium whitespace-nowrap">
                CASH ON DELIVERY
              </p>
            </div> */}
          </div>

          <div className='place-order-btn-wrapper'>
            <div className="w-full text-end mt-8 pb-8">
            <button
              type="submit"
              className="w-full sm:w-auto bg-black text-white px-16 py-3.5 text-sm font-medium rounded hover:bg-gray-800 transition-colors cursor-pointer"
            >
              PLACE ORDER
            </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default PlaceOrder