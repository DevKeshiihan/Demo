import React from "react";
import './App.css';
import Navbar from './Navbar';
import Footer  from './footer';
import Home from './Components/Home';
import AboutUS from './Components/AboutUS';
import Contact from './Components/Contact';
import Store from './Components/Store';
import ChatBot from './ChatBot';
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/AboutUS" element={<AboutUS/>} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Store" element={<Store />} />
        </Routes>
        <Footer/>
        <ChatBot />
      </BrowserRouter>
    </div>
  );
}

export default App;
