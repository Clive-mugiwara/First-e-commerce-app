import orderModel from "../models/orderModel.js";
import userModel from '../models/userModel.js';
import axios from "axios";
import sendOrderEmail from "../utils/sendOrderEmail.js";

const PAYSTACK_BASE_URL = "https://api.paystack.co";

// Built lazily so process.env is already populated by dotenv
const paystackHeaders = () => ({
  Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
  "Content-Type": "application/json",
});

// Paystack amounts are in the smallest currency unit (pesewas, kobo, cents)
const toSubunit = (amount) => Math.round(Number(amount) * 100);


//Placing orders using Cash on delivery

const placeOrder = async (req,res) => {

    try {
        const userId = req.user.id;
        const {items,amount,address} = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod:"COD",
            payment:false,
            date:Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        const emptyCart = {};
        for (let i = 0; i < 300; i++) {
          emptyCart[i] = 0;
        }

        await userModel.findByIdAndUpdate(
          userId,
          { cartData: emptyCart },
          { returnDocument: 'after' },
        );
        

        // await userModel.findByIdAndUpdate(userId,{cardData:{}});

        // res.json({success:true,message:"Order Placed"})
        sendOrderEmail(newOrder).catch((err) =>
          console.log("Email error:", err.message),
        );

        res.json({
          success: true,
          message: "Order Placed",
          orderId: newOrder._id,
        });


    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
        
    }

}


// Placing order using Paystack
const placeOrderPaystack = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items, amount, address } = req.body;
    const { origin } = req.headers;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "Paystack",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    const user = await userModel.findById(userId);
    const email = address?.email || user?.email;

    if (!email) {
      await orderModel.findByIdAndDelete(newOrder._id);
      return res.json({ success: false, message: "Customer email is required" });
    }

    // Unique reference per attempt, so a customer can retry payment
    const reference = `${newOrder._id}_${Date.now()}`;

    const response = await axios.post(
      `${PAYSTACK_BASE_URL}/transaction/initialize`,
      {
        email,
        amount: toSubunit(amount),
        currency: process.env.PAYSTACK_CURRENCY || "GHS",
        reference,
        // Paystack appends ?reference=...&trxref=... to this URL
        callback_url: `${origin}/verify?orderId=${newOrder._id}`,
        metadata: {
          orderId: newOrder._id.toString(),
          userId,
        },
      },
      { headers: paystackHeaders() }
    );

    if (response.data.status) {
      res.json({
        success: true,
        authorization_url: response.data.data.authorization_url,
        reference: response.data.data.reference,
      });
    } else {
      await orderModel.findByIdAndDelete(newOrder._id);
      res.json({ success: false, message: response.data.message });
    }
  } catch (error) {
    console.log(error.response?.data || error);
    res.json({
      success: false,
      message: error.response?.data?.message || error.message,
    });
  }
};

// Verify Paystack payment (called from the frontend /verify page)
const verifyPaystack = async (req, res) => {
  try {
    const userId = req.user.id;
    const { orderId, reference} = req.body;

    if (!orderId || !reference) {
      return res.json({ success: false, message: "Missing orderId or reference" });
    }

    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    // Already confirmed (e.g. page refreshed)
    if (order.payment) {
      return res.json({ success: true, message: "Payment already confirmed" });
    }

    const response = await axios.get(
      `${PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: paystackHeaders() }
    );

    const trx = response.data.data;

    const isValid =
      response.data.status &&
      trx.status === "success" &&
      trx.metadata?.orderId === orderId &&
      trx.amount === toSubunit(order.amount);

    if (isValid) {
      const paidOrder = await orderModel.findOneAndUpdate(
        { _id: orderId, payment: false },
        { payment: true },
        { returnDocument: 'after' },
      );

      if (paidOrder) {
        const emptyCart = {};
        for (let i = 0; i < 300; i++) emptyCart[i] = 0;
        await userModel.findByIdAndUpdate(userId, { cartData: emptyCart });

        sendOrderEmail(paidOrder).catch((err) =>
          console.log("Email error:", err.message),
        );
      }

      return res.json({
        success: true,
        message: "Payment successful",
        orderId,
      });
    }

    // Payment definitively failed or was abandoned: remove the unpaid order
    if (["failed", "abandoned", "reversed"].includes(trx?.status)) {
      await orderModel.findByIdAndDelete(orderId);
      return res.json({ success: false, message: "Payment was not completed" });
    }

    // Still pending or mismatched: leave the order alone
    res.json({ success: false, message: "Payment could not be confirmed yet" });
  } catch (error) {
    console.log(error.response?.data || error);
    res.json({
      success: false,
      message: error.response?.data?.message || error.message,
    });
  }
};


// All orders data for Admin panel
const allOrders = async (req,res) => {

    try {

        const orders = await orderModel.find({})
        res.json({success:true,orders})        

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }

}



// All orders data for frontend
const userOrders = async (req,res) => {
    try {
        
        const userId = req.user.id;

        const orders = await orderModel.find({ userId })
        res.json({success:true,orders})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
        
    }

}


//update order status from Admin
const updateStatus = async (req,res) => {
    try {
        
        const {orderId, status} = req.body
        
        await orderModel.findByIdAndUpdate(orderId, {status})
        res.json({success:true,message: 'Status Updated'})


    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }
}


export {placeOrder,placeOrderPaystack,allOrders,userOrders,updateStatus,verifyPaystack}