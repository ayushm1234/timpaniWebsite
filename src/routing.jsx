// App.js
import { Routes, Route } from 'react-router-dom';
import Timpani from './pages/timpaniDA';
import About from './pages/about';
import Home from './pages/home';
import React from 'react';
import Interval from './pages/interval';
export default function Routing() {
   return (
      <>
         <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/Timpani" element={<Timpani />} />
            <Route path="/Interval" element={<Interval />} />
            <Route path="/About" element={<About />} />
         </Routes>
      </>
   );
};
 
