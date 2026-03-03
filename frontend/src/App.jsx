import React, { useState } from 'react'
import {Route,Routes} from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Nav from './components/nav'
import { useDispatch, useSelector } from 'react-redux'
import Admindashboard from './pages/Admindashboard'

import { useEffect } from 'react'
import axios from 'axios'
import { logout, setUser } from './redux/authSlice'
import Addemploy from './pages/Addemploy'
import EmployeeDetail from './pages/EmployeeDetail'
const App = () => {
  const {user} = useSelector((state)=>state.auth)
  const[loading,setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(()=>{
    const checkAuth = async()=>{
      try {
        const res = await axios.get("http://localhost:3000/me",{withCredentials:true})
        dispatch(setUser(res?.data?.user))
      } catch (error) {
        dispatch(logout())
      }
      finally{
        setLoading(false)
      }
    }
    checkAuth()
  },[])

  if(loading){
    return(
      <div style={{textAlign:"center", marginTop:"200px"}}>
        <h2>Checking Session....</h2>
      </div>
    )
  }
  return (
    <>
    <Routes>
      {/* <Route path="/" element={<Admindashboard/>} /> */}
      <Route path = "/" element={!user?<Login/>:<Admindashboard/>}></Route>
      <Route path = "/signup" element = {<Signup/>}/>
      <Route path= "/admindashboard" element={user?<Admindashboard/>:<Login/>}/>
       <Route path = "/admin/add-employee" element={<Addemploy/>}></Route>
       <Route path = "/adminDashboard/employ" element={<EmployeeDetail/>}></Route>
    </Routes>
    </>
  )
}

export default App
