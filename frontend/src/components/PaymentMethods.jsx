import React, { useState } from "react";
import { Box, TextField, Button, Typography, Stack } from "@mui/material";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

// Razorpay script loader
const loadScript = (src) => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const PaymentPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePayment = async () => {
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const { data: { order } } = await axios.post("http://localhost:5002/api/checkout", {
      amount: formData.amount,
    });

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", 
      amount: order.amount,
      currency: "INR",
      name: "Your Website Name",
      description: "Payment Transaction",
      order_id: order.id,
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },
      handler: async (response) => {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;

        await axios.post("http://localhost:5002/api/paymentverification", {
          razorpay_order_id,
          razorpay_payment_id,
          razorpay_signature,
        });

        alert("Payment Successful!");
      },
      theme: {
        color: "#0f172a",
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <>
    <Navbar/>
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        p: 2,
      }}
    >
      <Typography variant="h4" sx={{mb:2,fontWeight:'bold'}}>
        Razorpay Payment
      </Typography>

      <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
        <TextField
          label="Name"
          variant="outlined"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Email"
          variant="outlined"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <TextField
          label="Phone"
          variant="outlined"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <TextField
          label="Amount (INR)"
          variant="outlined"
          name="amount"
          type="number"
          value={formData.amount}
          onChange={handleChange}
          required
        />
        <Button
          variant="contained"
          sx={{ bgcolor: "#0f172a", color: "white" }}
          onClick={handlePayment}
          disabled={
            !formData.name || !formData.email || !formData.phone || !formData.amount
          }
        >
          Pay Now
        </Button>
      </Stack>
    </Box>
    <Footer/>
    </>
  );
};

export default PaymentPage;
