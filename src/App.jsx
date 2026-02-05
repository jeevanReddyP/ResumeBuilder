import './App.css'
import { Routes,Route } from 'react-router-dom'
import Home from "../src/pages/Home"
import Login from "../src/pages/Login.jsx"
import Signin from "../src/pages/Register"
import Dashboard from './pages/Dashboard.jsx'
import Builder from './components/Builder.jsx'
import MyResumes from './components/MyResumes.jsx'
import Profile from './components/profile.jsx'
import ResumePreview from "../src/components/ResumePreview.jsx"
function App() {
  return(

<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/Register" element={<Signin/>}/>
  <Route path='/Dashboard' element={<Dashboard/>}/>
  <Route path='/builder' element={<Builder/>}/>
  <Route path='/my-resumes' element={<MyResumes/>}/>
  <Route path='/profile' element={<Profile/>}/>
  <Route path='/builder/:id' element={<Builder/>}/>
  <Route path="/resume/:id/preview" element={<ResumePreview />} />

</Routes>
  ) 
}

export default App
