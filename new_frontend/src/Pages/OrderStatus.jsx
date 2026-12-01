import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const OrderStatus = () => {

  const [searchParams] = useSearchParams()

  const status = searchParams.get('status')
  const orderId = searchParams.get('orderId')
  const message = searchParams.get('message')

  const isSuccess = status === 'success'

  return (
    <div className='min-h-[70vh] flex flex-col items-center justify-center text-center gap-4 px-6'>

      <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-4xl ${isSuccess ? 'bg-green-500' : 'bg-red-500'}`}>
        {isSuccess ? '✓' : '✕'}
      </div>

      <h1 className='text-2xl sm:text-3xl font-semibold text-gray-800'>
        {isSuccess ? 'Order Placed Successfully' : 'Order Failed'}
      </h1>

      <p className='text-gray-600 max-w-md'>
        {isSuccess
          ? 'Thank you for your purchase. The vendor has been notified and will process your order shortly.'
          : message || 'Something went wrong while placing your order. You have not been charged for a failed order.'}
      </p>

      {isSuccess && orderId && (
        <p className='text-sm text-gray-500'>
          Order ID: <span className='font-medium text-gray-700'>{orderId}</span>
        </p>
      )}

      <div className='flex flex-col sm:flex-row gap-3 mt-4'>
        {isSuccess ? (
          <>
            <Link to='/orders' className='bg-black text-white px-8 py-3 text-sm'>View My Orders</Link>
            <Link to='/' className='border border-black text-black px-8 py-3 text-sm'>Continue Shopping</Link>
          </>
        ) : (
          <>
            <Link to='/placeOrder' className='bg-black text-white px-8 py-3 text-sm'>Try Again</Link>
            <Link to='/cart' className='border border-black text-black px-8 py-3 text-sm'>Back to Cart</Link>
          </>
        )}
      </div>

    </div>
  )
}

export default OrderStatus
