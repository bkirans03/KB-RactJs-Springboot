import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import HeaderComponenet from './components/HeaderComponenet'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <HeaderComponenet/>
          <Routes>
            <Route path ='/' element={<ListEmployeeComponent/>}></Route>
            <Route path ='/getAllEms' element={<ListEmployeeComponent/>}></Route>
             <Route path ='/addEmployee' element={<EmployeeComponent/>}></Route>
          </Routes>
        <FooterComponent/>
      </BrowserRouter>
    </>
  )
}
 
export default App
