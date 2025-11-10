import { ScrollTrigger, SplitText } from 'gsap/all'
import './App.css'
import gsap from 'gsap'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing from './Pages/Landing'
import About from './Pages/About'
import Plans from './Pages/Plans'
function App() {
gsap.registerPlugin(ScrollTrigger,SplitText)
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path='/plans' element={<Plans/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
