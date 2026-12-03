import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from '../Components/Title';
import axios from 'axios';

const Orders = () => {
    const {backendUrl,token} = useContext(ShopContext);

    const [orderData,setOrderData] = useState([])

    const loadOrderData = async () => {
        try {
            if(!token) {
                return null
            }

            const response = await axios.post(backendUrl + '/api/order/userorders',{},{headers:{'auth-token': token}})
            if (response.data.success) {
                let allOrdersItem = []
                response.data.orders.map((order)=>{
                    order.items.map((item)=>{
                        item['status'] = order.status
                        item['payment'] = order.payment
                        item['paymentMethod'] = order.paymentMethod
                        item['date'] = order.date
                        allOrdersItem.push(item)
                    })
                })
                setOrderData(allOrdersItem.reverse());
            }


        } catch (error) {
            
        }
    }

    useEffect(()=>{
        loadOrderData()
    },[token])

  return (
    <div className="border-t pt-8 sm:pt-14 px-4 sm:px-8 lg:px-16 min-h-[70vh]">
      <div className="text-xl sm:text-2xl mb-4 sm:mb-6">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div>
        {orderData.map((item, index) => (
          <div
            key={index}
            className="py-4 sm:py-5 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            {/* Left Side: Product Image & Order Details */}
            <div className="flex items-start gap-4 sm:gap-6 text-xs sm:text-sm">
              <img
                className="w-16 h-20 sm:w-20 sm:h-24 object-cover rounded"
                src={item.image}
                alt={item.name}
              />
              <div className="flex-1">
                <p className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
                  {item.name}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-sm sm:text-base text-gray-700">
                  <p className="font-medium">${item.new_price}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>
                <p className="mt-1.5">
                  Date:{" "}
                  <span className="text-gray-400">
                    {new Date(item.date).toDateString()}
                  </span>
                </p>
                <p className="mt-1">
                  Payment:{" "}
                  <span className="text-gray-400">{item.paymentMethod}</span>
                </p>
              </div>
            </div>

            {/* Right Side: Order Status */}
            <div className="md:w-1/3 flex items-center justify-between md:justify-end pl-20 md:pl-0">
              <div className="flex items-center gap-2">
                <p className="min-w-2.5 h-2.5 rounded-full bg-green-500"></p>
                <p className="text-sm md:text-base font-medium">
                  {item.status}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders