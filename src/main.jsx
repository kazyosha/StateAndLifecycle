import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from './alert/App.jsx'
import Calculator from './caculate/Calculator.jsx';
import StudentInfoComponent from './studentTable/StudentInfoComponent.jsx';
import Conditional from './conditional-rendering/Conditional.jsx';
import AppLogin from './login/AppLogin.jsx';
import Home from './login/Home.jsx';

import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLogin />} />
        <Route path="/home" element={<Home />} />
        <Route path="/conditional" element={<Conditional />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/alert" element={<App />} />
        <Route path="/students" element={<StudentInfoComponent />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
