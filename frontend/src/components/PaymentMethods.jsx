


import React, { useState, useEffect } from "react";
import { Box, TextField, Button, Typography, Stack,Paper } from "@mui/material";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

const loadScript = (src) =>
  new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const PaymentPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [userId, setUserId] = useState(null);
  const [cartCourses, setCartCourses] = useState([]); 
  const [totalAmount, setTotalAmount] = useState(0);  
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUserAndCartCourses = async () => {
      try {
        const { data: { user } } = await axios.get("http://localhost:5002/user/getuser", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserId(user._id);

        if (!user.cart?.length) {
          alert("Cart is empty. Please add a course before proceeding.");
          return;
        }

        const { data: { courses } } = await axios.post(
          "http://localhost:5002/courses/getmultiple",
          { courseIds: user.cart }
        );

        setCartCourses(courses);
        setTotalAmount(courses.reduce((sum, c) => sum + (c.price || 0), 0));
      } catch (error) {
        console.error("Error loading user/cart data:", error);
        alert("Failed to load user/cart information.");
      }
    };
    fetchUserAndCartCourses();
  }, [token]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePayment = async () => {
    if (!(await loadScript("https://checkout.razorpay.com/v1/checkout.js"))) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    try {
      const { data: { order } } = await axios.post(
        "http://localhost:5002/api/checkout",
        { amount: totalAmount }
      );

      if (!order) throw new Error("Order not received from backend");

      const options = {
        key: "rzp_test_uyLggcbt8y3G6D",       
        amount: order.amount,               
        currency: "INR",
        name: "LMS",
        description: "Course Purchase",
        order_id: order.id,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        handler: async (response) => {
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;
          await axios.post(
            "http://localhost:5002/api/paymentverification",
            {
              razorpay_order_id,
              razorpay_payment_id,
              razorpay_signature,
              userId,
              courseIds: cartCourses.map(c => c._id),
              amount: totalAmount,
            }
          );
          alert("Payment Successful!");
        },
        theme: { color: "#0f172a" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error("Payment error:", err);
      alert(err?.response?.data?.error || "Checkout failed. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
      <Paper
          elevation={3}
          sx={{ padding: '2rem', width: '400px', textAlign: 'center',ml:55,mb:7,mt:7}}
          
        >
      <Box sx={{
        // minHeight: "100vh", bgcolor: "#f5f5f5",
        // display: "flex", alignItems: "center", justifyContent: "center",
        // flexDirection: "column", p: 2
      }}>

        <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
          Razorpay Payment
        </Typography>

        <Typography variant="h6" sx={{ mb: 2 }}>
          Total Amount: ₹  {totalAmount}
        </Typography>

        <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
          <TextField
            label="Name" variant="outlined" name="name"
            value={formData.name} onChange={handleChange} required
            size="small"
          />
          <TextField
            label="Email" variant="outlined" name="email"
            value={formData.email} onChange={handleChange} required
              size="small"
          />
          <TextField
            label="Phone" variant="outlined" name="phone"
            value={formData.phone} onChange={handleChange} required
              size="small"
          />
          <Button
            variant="contained"
            sx={{ bgcolor: "#0f172a", color: "white" }}
            onClick={handlePayment}
            disabled={
              !formData.name || !formData.email || !formData.phone ||
              !totalAmount || !userId
            }
          >
            Pay&nbsp;₹ {totalAmount}
          </Button>
        </Stack>
      </Box>
      </Paper>
      <Footer />
    </>
  );
};

export default PaymentPage;
