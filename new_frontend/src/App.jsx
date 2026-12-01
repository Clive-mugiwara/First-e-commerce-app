import './App.css';
import {Navbar} from './Components/Navbar/Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import { Shop } from './Pages/Shop';
import { ShopCategory } from './Pages/ShopCategory';
import { Product } from './Pages/Product';
import { Cart } from './Pages/Cart';
import { LoginSignup } from './Pages/LoginSignup';
import { Footer } from './Components/Footer/Footer';
import PlaceOrder from './Pages/PlaceOrder';
import Orders from './Pages/Orders';
import Verify from './Pages/Verify';
import OrderStatus from './Pages/OrderStatus';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <div>
      <ToastContainer />
      <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/rings' element={<ShopCategory category="Rings"/>}/>
        <Route path='/anklets' element={<ShopCategory category="Anklets"/>}/>
        <Route path='/wristwatch' element={<ShopCategory category="Wristwatch"/>}/>
        <Route path='/others' element={<ShopCategory category="Others"/>}/>
        <Route path = "product" element={<Product/>}>
          <Route path=':productId' element={<Product/>}/>
        </Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<LoginSignup/>}/>
        <Route path='/placeOrder' element={<PlaceOrder/>}/>
        <Route path='/orders' element={<Orders/>}/>
        <Route path='/verify' element={<Verify/>}/>
        <Route path='/order-status' element={<OrderStatus/>}/>
        </Routes>
       <Footer/>
      
    </div>
  );
}

export default App;
