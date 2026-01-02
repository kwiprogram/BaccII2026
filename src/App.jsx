import React from 'react'
import Homepage from './Components/Homepage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sience from './Components/Sience'
import Socity from './Components/Socity'

const App = () => {
  return (
    <div>
      
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Homepage/>}/>
          <Route path='/science' element={<Sience/>}/>
          <Route path='/scienceAndSocity' element={<Socity/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App