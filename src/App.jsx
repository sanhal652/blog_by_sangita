import { useState,useEffect } from 'react'
import { Outlet } from 'react-router-dom';
import './App.css'
import { Editor } from '@tinymce/tinymce-react';
import { useDispatch } from 'react-redux'
import authService from './Appwrite/auth'
import { login,logout } from './store/authSlice'
import { Footer, Header } from './components'
function App() {
   const[loading,setLoading]=useState(true)
   const dispatch=useDispatch();
   useEffect(()=>
  {
    authService.getCurrentUser()
    .then((userData)=>{
      if(userData)
      {
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .finally(()=>
    {
      setLoading(false)
    })
  },[])
  
 return !loading ? (
  <div className='min-h-screen flex flex-col bg-[#0f172a] text-slate-200'>
    <Header />
    <main className="grow flex items-center justify-center py-8">
      <Outlet />
    </main>
    <Footer />
  </div>
) : (
  <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center ">
    <h1 className="text-2xl font-bold">Loading...</h1>
  </div>
);
}

export default App;
