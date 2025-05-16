import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import dropin from "braintree-web-drop-in";
import axios from "axios";
import {
  Box,
  Button,
  Typography,
  Stack,
  Paper,
  TextField,
  Alert,
  Snackbar
} from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PaymentPage = () => {
  const navigate = useNavigate();

  const [alert, setAlert] = useState({
    open: false,
    severity: 'info',
    message: ''
  });
  const handleCloseAlert = () => {
    setAlert(prev => ({ ...prev, open: false }));
  };

  const [clientToken, setClientToken] = useState(null);
  const [bInstance, setBInstance] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [userId, setUserId] = useState(null);
  const [cartCourses, setCartCourses] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const token = localStorage.getItem("token");
  const dropinContainer = useRef(null);

  useEffect(() => {
    const setup = async () => {
      try {
        const {
          data: { user },
        } = await axios.get("http://localhost:5002/user/getuser", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserId(user._id);

        if (!user.cart?.length) {
          setAlert({ open: true, severity: 'warning', message: 'Cart is empty. Please add a course before proceeding.' });
          return;
        }

        const {
          data: { courses },
        } = await axios.post("http://localhost:5002/courses/getmultiple", {
          courseIds: user.cart,
        });
        setCartCourses(courses);

        const sum = courses.reduce((acc, c) => acc + (c.price || 0), 0);
        setTotalAmount(sum);

        const {
          data: { clientToken },
        } = await axios.get("http://localhost:5002/api/braintree/token");
        setClientToken(clientToken);
      } catch (err) {
        console.error("Setup error:", err);
        setAlert({ open: true, severity: 'error', message: 'Failed to initialize payment. Please try again.' });
      }
    };

    setup();
  }, [token]);


  useEffect(() => {
    if (!clientToken || !dropinContainer.current) return;

    dropin
      .create({
        authorization: clientToken,
        container: dropinContainer.current,
        paypal: {
          flow: "checkout",
          amount: totalAmount.toFixed(2),
          currency: "INR",
        },
      })
      .then((instance) => {
        setBInstance(instance);
      })
      .catch((err) => {
        console.error("Drop-in init error:", err);
        setAlert({ open: true, severity: 'error', message: 'Payment UI failed to load. Please refresh.' });
      })
      .finally(() => {
        setLoading(false);
      });

    return () => {
      if (bInstance) bInstance.teardown();
    };
  }, [clientToken, totalAmount]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePayment = async () => {
    if (!bInstance) {
      setAlert({ open: true, severity: 'warning', message: 'Payment UI not ready' });
      return;
    }
    try {
      const { nonce } = await bInstance.requestPaymentMethod();
  
      const { data } = await axios.post(
        "http://localhost:5002/api/braintree/checkout",
        {
          paymentMethodNonce: nonce,
          amount: totalAmount,
          userId,
          courseIds: cartCourses.map((c) => c._id),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      if (data.success) {
        setAlert({ open: true, severity: 'success', message: 'Payment successful! Transaction ID: ' + data.transaction.id });
  
        await axios.delete(
          "http://localhost:5002/user/clear-cart",
          { headers: { Authorization: `Bearer ${token}` } }
        );
  
        setCartCourses([]);
        setTotalAmount(0);
        navigate("/");
      } else {
        setAlert({ open: true, severity: 'error', message: 'Payment failed: ' + data.error });
      }
    } catch (err) {
      console.error("Payment error:", err);
      setAlert({ open: true, severity: 'error', message: err.response?.data?.error || err.message });
    }
  };
  
  return (
    <>
      <Navbar />
      <Paper sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 8, mb: 5 }}>
        <Typography variant="h4" mb={2}>
          Checkout
        </Typography>

        <Box mb={3}>
          <Typography variant="subtitle1">
            <strong>Total Amount:</strong> $ {totalAmount.toFixed(2)}
          </Typography>
        </Box>

        <Stack spacing={2} mb={3}>
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            size="small"
          />
          <TextField
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            size="small"
          />
          <TextField
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            size="small"
          />
        </Stack>

        <Box mb={3} sx={{ minHeight: 200, position: "relative" }}>
          {/* <Typography sx={{ml:0,fontWeight:'bold'}}>Payment Methods</Typography> */}
          {loading && (
            <Typography
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              Loading payment options…
            </Typography>
          )}
          <div ref={dropinContainer} />
        </Box>

        <Button
          variant="contained"
          sx={{ bgcolor: "#0f172a", color: "white" }}
          onClick={handlePayment}
          disabled={
            loading ||
            !bInstance ||
            !formData.name ||
            !formData.email ||
            !formData.phone ||
            !totalAmount ||
            !userId
          }
        >
          Pay $ {totalAmount.toFixed(2)}
        </Button>
      </Paper>

      {/* Global Snackbar Alert */}
      <Snackbar
        open={alert.open}
        autoHideDuration={6000}
        onClose={handleCloseAlert}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseAlert} severity={alert.severity} sx={{ width: '100%' }}>
          {alert.message}
        </Alert>
      </Snackbar>

      <Footer />
    </>
  );
};

export default PaymentPage;