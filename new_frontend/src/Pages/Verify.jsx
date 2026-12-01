import React, { useContext, useEffect, useRef } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useSearchParams } from "react-router-dom";
import axios from 'axios'

const Verify = () => {
  const { navigate, token, setCartItems, backendUrl } = useContext(ShopContext);
  const [searchParams, setSearchParams] = useSearchParams();

    //   const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");
  const reference = searchParams.get('reference')

  const hasVerified = useRef(false)

  const verifyPayment = async () => {
    try {
      if (!token) return null;
      const response = await axios.post(
        backendUrl + "/api/order/verifyPaystack",
        { orderId, reference },
        { headers: { 'auth-token': token } },
      );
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
    } catch (error) {
      toast.error(error.message);
      navigate('/order-status?status=failed')
    }
  };

  useEffect(() => {
    if (!token || hasVerified.current) return;

    if (!orderId || !reference) {
      toast.error("Invalid payment link");
      navigate("/cart");
      return;
    }

    hasVerified.current = true;
    verifyPayment();
  }, [token]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
      <p className="text-gray-600">
        Verifying your payment, please do not close this page...
      </p>
    </div>
  );
};

export default Verify;
