import logo from './logo.svg';
import './App.css';
import One from './One.jsx'
import Two from './Two.jsx'
import Three from './Three.jsx'
import Four from './Four.jsx'
import Six from './Six.jsx';
import Ternary from "./Ternary.jsx";
import Event1 from "./Event1.jsx";
import Event2 from "./Event2.jsx";
import Inbuilt from "./Inbuilt.jsx";
import Calculator from "./Calculator.jsx";
import Five1 from "./Five1.jsx";
import Five2 from "./Five2.jsx";
import Five3 from "./Five3.jsx";
import Navbar from "./Navbar.jsx";
import {BrowserRouter,Route,Routes} from "react-router-dom";
import Home from "./Home.jsx";
import Login from "./Login.jsx";
import Aboutus from "./Aboutus.jsx";
import References from "./References";
import ContactUs from "./ContactUs";

function App() {
  return (
    <div className="App">

     <Ternary/>
     <Event1/>
     <Event2/>
     <Inbuilt/>
     <Calculator/>
     <Five1/>
     <Five2/>
     <Five3/>
       <BrowserRouter>
         <Navbar/>
       <Routes>
          <Route path="/" elements={<Home/>}/>
          <Route path="/login" elements={<Login/>}/>
          <Route path="/about us" elements={<Aboutus/>}/>
       </Routes>

       </BrowserRouter>

       <References/>
       <ContactUs/>
    </div>
  );
}

export default App;
