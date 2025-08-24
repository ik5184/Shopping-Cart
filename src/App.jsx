import React, { useEffect } from 'react';
import  './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './Components/Home';
import CartComponent from './Components/CartComponent';

// import StarRating from './Components/Machine-coding/StarRating';
// import LIghtDark from './Components/LightDarkMode/LIghtDark';


function App() {
  return (
    <>
    <BrowserRouter>
    
     
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartComponent />} />
        </Routes>
      )

    </BrowserRouter> 

    
    
    </>
  );
}
export default App
