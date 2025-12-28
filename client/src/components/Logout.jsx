import React from 'react'
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';
import { LogOutIcon } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function Logout() {
    const navigate = useNavigate();
    const handleLogout = async ()=>{
  
        
          const result = await fetch("/logout", {
            method: "POST",
            headers: {
              "Content-Type": 'application/json'
            },
         
            credentials: 'include',
          });
          const data = await result.json();
       
          if (data.success) {
        
        
            navigate("/login");
            toast.success(data.message)
        
          } else {
            navigate("/");
          
          }
        }
  return (
    <>
    <Toaster/>
   <Button onClick={handleLogout} className={'bg-purple-400'} > <LogOutIcon></LogOutIcon> LogOut</Button>
    </>
  )
}
