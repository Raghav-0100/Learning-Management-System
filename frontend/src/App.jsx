import { Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import Courses from './components/NavbarLinks/Courses.jsx';
import Explore from './components/NavbarLinks/Explore.jsx';
import PlansPricing from './components/NavbarLinks/PlansPricing.jsx';
import TeachOnUdemy from './components/NavbarLinks/TeachOnUdemy.jsx';
import UdemyBusiness from './components/NavbarLinks/UdemyBusiness.jsx';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import Logout from './components/Logout.jsx';
import Signup from './components/Signup.jsx';



const App = () => (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/plans-pricing" element={<PlansPricing />} />
      <Route path="/teach-on-udemy" element={<TeachOnUdemy />} /> 
      <Route path="/udemy-business" element={<UdemyBusiness />} />  
      <Route path="/Profile" element={<Profile />} />
      <Route path="/Logout" element={<Logout />} />
      <Route path="/Signup" element={<Signup />} />
    </Routes>
);

export default App;






