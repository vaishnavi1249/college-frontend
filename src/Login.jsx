import React,{useState} from "react";
import {useNavigate} from "react-router-dom";

function Login(){

 const navigate = useNavigate();

 const [username,setUsername] = useState("");
 const [password,setPassword] = useState("");
 const [role,setRole] = useState("");

 const handleLogin = (e)=>{

  e.preventDefault();

  if(role === "ADMIN"){
   navigate("/admin");
  }
  else if(role === "STUDENT"){
   navigate("/student");
  }

 };

 return(

  <div>

   <h2>Login</h2>

   <form onSubmit={handleLogin}>

    <input
     placeholder="Username"
     value={username}
     onChange={(e)=>setUsername(e.target.value)}
    />

    <br/>

    <input
     type="password"
     placeholder="Password"
     value={password}
     onChange={(e)=>setPassword(e.target.value)}
    />

    <br/>

    <select
     value={role}
     onChange={(e)=>setRole(e.target.value)}
    >

     <option value="">Select Role</option>
     <option value="ADMIN">ADMIN</option>
     <option value="STUDENT">STUDENT</option>

    </select>

    <br/>

    <button type="submit">
     Login
    </button>

   </form>

  </div>

 );

}

export default Login;