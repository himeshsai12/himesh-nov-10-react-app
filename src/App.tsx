
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './himesh1/home'
import Aboutus from './himesh1/aboutus '
import Contactus from './himesh1/contactus'
import Movies from './himesh1/movies'

export default function App() {
  return (
    <div>
    <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/contact" element={<Contactus />} />
          <Route path="/movies" element={<Movies />} />
        </Routes>
      </BrowserRouter>
      
    </div>
  )
}
