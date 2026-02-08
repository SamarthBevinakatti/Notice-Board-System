import React from 'react'
import {createBrowserRouter, Route, RouterProvider, Routes} from "react-router-dom"
import AdminDashboard from './Components/Admin/AdminDashBoard'
import AddNotice from './Components/Admin/AddNotice'
import ManageNotices from './Components/Admin/ManageNotice'
import EditNotice from './Components/Admin/EditNotice'
import Home from './Components/Student/Home'
import ImportantNotices from './Components/Student/ImportantNotices'
import DepartmentNotices from './Components/Student/DepartmentNotices'
import Navbar from './Components/Navbar'
import Login from './Components/Login'
import SignUp from './Components/SignUp'


const App = () => {
  return (

    <Routes>
    
      {/* Admin */}

      <Route path='/' element={<Navbar/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<SignUp/>}/>
      <Route path='/admin' element={<AdminDashboard/>}/>
      <Route path='/add' element={<AddNotice/>}/>
      <Route path='/manage' element={<ManageNotices/>}/>
      <Route path='/editnotice/:id' element={<EditNotice/>}/>


      {/* Student */}

      <Route path='/home' element={<Home/>}/>
      <Route path='/important' element={<ImportantNotices/>}/>
      <Route path='/department' element={<DepartmentNotices/>}/>
    </Routes>
    )
}

export default App