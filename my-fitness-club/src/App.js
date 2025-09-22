import './App.css';
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Trainers from './Components/Trainers';
import Servicesed from './Components/Servicesed';
import AboutUs from './Components/AboutUs';
import Login from './Components/LogingRegister/Login.jsx';
import SignUp from './Components/LogingRegister/SignUp.jsx';
import Format from './Page/Format.jsx';
import Myprofile from './Page/Myprofile.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/Home" element={<Home/>} />
          <Route path="/Navbar" element={<Navbar/>} />
          <Route path='/Servicesed' element={<Servicesed/>}/>
          <Route path='/Trainers' element={<Trainers/>}/>
          <Route path='/AboutUs' element={<AboutUs/>}/>
          <Route path='/' element={<Login/>}/>
          <Route path='/SignUp' element={<SignUp/>}/>
          <Route path='/Format' element={<Format/>}/>
          <Route path='/Myprofile' element={<Myprofile/>}/>
        </Routes>
      </div>
    </Router>
  );
}

export default App;

