// src/pages/AuthSuccess.jsx
import React, { useEffect } from 'react';

export default function AuthSuccess() {
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');

    if (token) {
      localStorage.setItem('jwt', token);
      window.location.href = '/'; 
    } else {
      console.error("JWT token not found in URL");
    }
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      Logging you in...
    </div>
  );
}
