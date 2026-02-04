import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Images from './components/Images'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/images" element={<Images />} />
    </Routes>
  )
}

export default App