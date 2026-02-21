import React,{useEffect,useState} from 'react'                  //acts like a protective container
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

 export default function AuthLayout({children,authentication=true}) {
    const navigate=useNavigate();
    const[loader,setLoader]=useState(true);
    const authStatus=useSelector((state)=> state.auth.status)
    useEffect(()=>{
        if(authentication && authStatus!== authentication)
        {
            navigate("/login");
        }
        else if(!authentication && authStatus !==authentication)
        {
            navigate("/");
        }
        setLoader(false);
    },[authStatus,navigate,authentication])
  return (
    <div>{loader ? <div>Loading...</div> : children}</div>
  )
}

