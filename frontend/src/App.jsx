// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Home from "./components/Home.jsx";
// import Courses from './components/NavbarLinks/Courses.jsx';
// import Explore from './components/NavbarLinks/Explore.jsx';
// import PlansPricing from './components/NavbarLinks/PlansPricing.jsx';
// import TeachOnUdemy from './components/NavbarLinks/TeachOnUdemy.jsx';
// import UdemyBusiness from './components/NavbarLinks/UdemyBusiness.jsx';


// const App = () => (
//   <Router>
//     <Routes>
//     <Route path="/" element={<Home/>}/>
//       <Route path="/explore" element={<Explore />} />
//       <Route path="/plans-pricing" element={<PlansPricing />} />
//       <Route path="/courses" element={<Courses />} />
//       <Route path="/teach-on-udemy" element={<TeachOnUdemy />} />
//       <Route path="/udemy-business" element={<UdemyBusiness />} />
//     </Routes>
//   </Router>
// );

// export default App;

import { Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import Courses from './components/NavbarLinks/Courses.jsx';
import Explore from './components/NavbarLinks/Explore.jsx';
import PlansPricing from './components/NavbarLinks/PlansPricing.jsx';
import TeachOnUdemy from './components/NavbarLinks/TeachOnUdemy.jsx';
import UdemyBusiness from './components/NavbarLinks/UdemyBusiness.jsx';



const App = () => (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/plans-pricing" element={<PlansPricing />} />
      <Route path="/teach-on-udemy" element={<TeachOnUdemy />} /> 
      <Route path="/udemy-business" element={<UdemyBusiness />} />  
    </Routes>
);

export default App;


