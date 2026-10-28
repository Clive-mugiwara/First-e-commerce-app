import React, { createContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { toast } from 'react-toastify';

export const ShopContext = createContext(null);

const getDefaultCart = () =>{
        let cart = {};
        for (let index = 0; index < 300+1; index++) {
            cart[index] = 0;
        }
        return cart;
    }



const ShopContextProvider = (props) => {


    const [all_product,setAll_Product] = useState([]);
    const [cartItems,setCartItems] = useState(getDefaultCart());
    const [token, setToken] = useState("");
    const navigate = useNavigate();
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    // ---------- Session expiry handling ----------
    const sessionHandled = useRef(false);

    const handleSessionExpired = () => {
        // Several requests can fail at once; only react to the first one
        if (sessionHandled.current) return;
        sessionHandled.current = true;

        localStorage.removeItem('auth-token');
        setToken('');
        setCartItems(getDefaultCart());
        toast.error('Session expired, please log in again');
        navigate('/login');
    };

    // Helper for fetch calls: handles 401 and returns parsed JSON otherwise
    const parseResponse = (response) => {
        if (response.status === 401) {
            handleSessionExpired();
            return null;
        }
        return response.json();
    };

    // Global axios interceptor: covers every axios call in the app
    // (PlaceOrder, Verify, etc.)
    useEffect(() => {
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response?.status === 401) {
                    handleSessionExpired();
                }
                return Promise.reject(error);
            }
        );
        return () => axios.interceptors.response.eject(interceptor);
    }, []);

    // Allow the guard to fire again after a new login
    useEffect(() => {
        if (token) sessionHandled.current = false;
    }, [token]);
    // ---------------------------------------------

    useEffect(()=>{
        fetch('http://localhost:4000/allproducts')
        .then((response)=>response.json())
        .then((data)=>setAll_Product(data))

        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/getcart',{
                method: 'POST',
                headers: {
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json',
                },
                body:"",
            }).then(parseResponse)
            .then((data)=>{
                // data is null on 401, and has `errors` if the server rejected the request
                if (data && !data.errors) {
                    setCartItems(data);
                }
            });
        }
    },[])

    const addToCart = (itemId) =>{
        setCartItems((prev)=>({...prev,[itemId]:(prev[itemId] || 0)+1}));
        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/addtocart',{
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json',
                },
                body:JSON.stringify({"itemId":itemId})
            })
            .then(parseResponse)
            .then((data)=>console.log(data));
        }
    }



    const removeFromCart = (itemId) =>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}));
        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/removefromcart',{
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json',
                },
                body:JSON.stringify({"itemId":itemId})
            })
            .then(parseResponse)
            .then((data)=>console.log(data));
        }
        // console.log(cartItems);
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for(const item in cartItems)
        {
            if(cartItems[item]>0)
            {
                let itemInfo = all_product.find((product)=>product.id===Number(item))
                if(itemInfo){
                    totalAmount += itemInfo.new_price *cartItems[item];
                }
            }
        }
        return totalAmount;
    }

    const getTotalCartItems = () =>{
        let totalItem = 0;
        for(const item in cartItems)
        {
            if(cartItems[item]>0)
            {
                totalItem+=cartItems[item];
            }
        }
        return totalItem;
    }


    // Restore token from localStorage on refresh, then load the saved cart
    useEffect(() => {
      if (!token && localStorage.getItem("auth-token")) {
        const savedToken = localStorage.getItem("auth-token");
        setToken(savedToken);
      }
    }, []);

    const contextValue = {navigate,token,getTotalCartAmount,getTotalCartItems,all_product,cartItems,setCartItems,addToCart,removeFromCart,backendUrl};

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
