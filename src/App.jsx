import Navbar from "./components/Navbar"
import Home from "./components/Home"
import About from "./components/About"
import Portfolio from "./components/Portfolio"
import Experince from "./components/Experince"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import toast, { Toaster } from 'react-hot-toast';

function App() {
  
  return (
    <>
     <div>
       <Navbar/>
      <Home/>
      <About/>
      <Portfolio/>
      <Experince/>
      <Contact/>
      <Footer/>
     </div>
     <Toaster />
    </>
  )
}

export default App
