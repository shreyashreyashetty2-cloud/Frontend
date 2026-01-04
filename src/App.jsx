import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import View from './pages/View'
import MuiForm from './components/MuiForm'
import AddForm from './pages/AddForm'
import { ToastContainer, toast } from 'react-toastify';
import Edit from './pages/Edit'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
    <ToastContainer />
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<View/>}></Route>
      <Route path="/Form"element={<MuiForm/>}></Route>
      <Route path="/Add"element={<AddForm/>}/>
      <Route path= "/Edit/:id"element={<Edit/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  )
}
export default App
