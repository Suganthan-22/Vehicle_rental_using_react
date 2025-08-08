import logo from './logo.svg';
import './App.css';
import {Route,Routes} from 'react-router-dom'
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './components/Home';
import Navbar from './components/Navbar';
import PostVehicles from './components/PostVehicles';
import Profile from './components/Profile';
import { useLocation } from 'react-router-dom';
import BookVehicles from './Pages/BookVehicles';
import RentVehicle from './Pages/RentVehicle';
import Edit from './components/Edit';
import Payment from './components/Payment';

function App() {
  const location=useLocation()
      const hideNav= location.pathname==='/signup'||location.pathname==='/login'
  return (
    <div className="App">
      
       {!hideNav&&<Navbar/>}
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/signup' element={<Signup/>}/>
         <Route path='/login' element={<Login/>}/> 
         <Route path='/postVehicles' element={<PostVehicles/>}/>  
         <Route path='/bookVehicles' element={<BookVehicles/>}/>  
         <Route path='/profile' element={<Profile/>}/>
         <Route path='/rentvehicle' element={<RentVehicle/>}></Route>
         <Route path='/edit/:id' element={<Edit/>}></Route>
         <Route path='/payment' element={<Payment/>}></Route>
      </Routes>
      

    
    </div>
  );
}

export default App;
