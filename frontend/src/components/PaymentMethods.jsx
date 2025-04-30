import React, { useState, useEffect } from "react";
import { Box, TextField, Button, Typography, Stack } from "@mui/material";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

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
  });

  const [userId, setUserId] = useState(null);
  const [cartCourses, setCartCourses] = useState([]); 
  const [totalAmount, setTotalAmount] = useState(0);  
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUserAndCartCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5002/user/getuser", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = res.data.user;
        setUserId(user._id);

        if (user.cart && user.cart.length > 0) {
          const courseRes = await axios.post("http://localhost:5002/courses/getmultiple", {
            courseIds: user.cart,
          });

          const courses = courseRes.data.courses;
          setCartCourses(courses);

          const total = courses.reduce((sum, course) => sum + (course.price || 0), 0);
          setTotalAmount(total);
        } else {
          alert("Cart is empty. Please add a course before proceeding.");
        }
      } catch (error) {
        console.error("Error loading user/cart data:", error);
        alert("Failed to load user/cart information.");
      }
    };

    fetchUserAndCartCourses();
  }, [token]);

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

    try {
      const response = await axios.post("http://localhost:5002/api/checkout", {
        amount: totalAmount,
      });

      const order = response.data.order;

      if (!order) {
        throw new Error("Order not received from backend");
      }

      const options = {
        key:"rzp_test_uyLggcbt8y3G6D",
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

          await axios.post("http://localhost:5002/api/paymentverification", {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            userId,
            courseIds: cartCourses.map(c => c._id),
            amount: totalAmount,
          });

          alert("Payment Successful!");
        },
        theme: {
          color: "#0f172a",
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();

    } catch (err) {
      console.error("Payment error:", err);
      alert(err?.response?.data?.error || "Checkout failed. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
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
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
          Razorpay Payment
        </Typography>

        <Typography variant="h6" sx={{ mb: 2 }}>
          Total Amount:₹         {totalAmount}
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
          <Button
            variant="contained"
            sx={{ bgcolor: "#0f172a", color: "white" }}
            onClick={handlePayment}
            disabled={
              !formData.name || !formData.email || !formData.phone || !totalAmount || !userId
            }
          >
            Pay ₹  {totalAmount}
          </Button> 
        </Stack>
      </Box>
      <Footer />
    </>
  );
};

export default PaymentPage;
