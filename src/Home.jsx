import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {

 const navigate = useNavigate();

 return (

  <div style={{textAlign:"center"}}>

   <h1>College Portal</h1>

   <p>Role Based Login System</p>

   <button onClick={()=>navigate("/login")}>
    Login
   </button>

   <button onClick={()=>navigate("/register")}>
    Register
   </button>

  </div>

 );

}

export default Home;