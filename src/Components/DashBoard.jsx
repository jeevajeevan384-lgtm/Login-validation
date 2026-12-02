import React from 'react'
import { useLocation } from 'react-router-dom';

function DashBoard() {

  
  const location= useLocation();  //for displaying user name in the dash after login
  const data=location.state;



  return (
    <>
    <div>WELCOME MA BOY</div>
    <h1>welcome : {data?.fname}</h1>
    
    
    </> 
  
  )
}

export default DashBoard;