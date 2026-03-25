import { useState } from 'react'
import './App.css'
import { Outlet} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Hero from './component/Hero';
import About from './component/About';
import Skills from './component/Skills'
import Project from './component/Project';
// import Contect from './component/Contect';
// import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    
    <>
    <main>
      {/* <Navbar/> */}
       <Hero/>
      <About/>
      <Skills/>
      <Project/>
      <Footer/>
      <Outlet/>
    <ToastContainer position="top-right" autoClose={2000} />
    </main>
    </>
    
  )
}

export default App
