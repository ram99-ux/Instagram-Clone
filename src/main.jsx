import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter as Router , Routes,Route } from 'react-router-dom'
import ViewStory from './ViewStory.jsx'
import Profile from './Profile.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<App/>}/>
        <Route path='/story/:id/:tot' element={<ViewStory/>}/>
        <Route path='/profile' element={<Profile/>}/>
      </Routes>
    </Router>
  </StrictMode>
)
