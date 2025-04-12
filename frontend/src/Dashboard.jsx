import { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5002/user", { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleLogout = () => {
    window.open("https://accounts.google.com/Logout", "_blank");
    setTimeout(() => {
      window.location.href = "http://localhost:5002/Logout";
    }, 1000);
  };

  return user ? (
    <div>
      <h2>Welcome, {user.username}</h2>
      <h4>Email: {user.email}</h4>
      <button onClick={handleLogout}>Logout</button>
    </div>
  ) : (
    <h2>Loading...</h2>
  );
};

export default Dashboard;


