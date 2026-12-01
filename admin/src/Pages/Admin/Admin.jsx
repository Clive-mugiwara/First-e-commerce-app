import React from 'react'
import './Admin.css'
import Sidebar from '../../Components/Sidebar/Sidebar'
import {Routes,Route} from 'react-router-dom'
import AddProduct from '../../Components/AddProduct/AddProduct'
import ListProduct from '../../Components/ListProduct/ListProduct'
import Orders from '../../Components/CustomerOrders/Orders'


const Admin = ({token}) => {
  return (
    <div className='admin'>
        <Sidebar/>
        <Routes>
            <Route path='/addproduct' element={<AddProduct token={token} />}/>
            <Route path='/listproduct'  element={<ListProduct token={token} />}/>
            <Route path='/orders' element={<Orders token={token} />}/>
        </Routes>
    </div>
  )
}

export default Admin