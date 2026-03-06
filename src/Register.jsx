import React, {useState} from "react";

function Register(){

 const [username,setUsername] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");
 const [role,setRole] = useState("");

 const handleSubmit = (e)=>{

  e.preventDefault();

  console.log(username,email,password,role);

 };

 return(

  <div>

   <h2>Register</h2>

   <form onSubmit={handleSubmit}>

    <input
     placeholder="Username"
     onChange={(e)=>setUsername(e.target.value)}
    />

    <br/>

    <input
     placeholder="Email"
     onChange={(e)=>setEmail(e.target.value)}
    />

    <br/>

    <input
     type="password"
     placeholder="Password"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <br/>

    <select onChange={(e)=>setRole(e.target.value)}>

     <option>Select Role</option>
     <option value="ADMIN">ADMIN</option>
     <option value="STUDENT">STUDENT</option>

    </select>

    <br/>

    <button type="submit">
     Register
    </button>

   </form>

  </div>

 );

}

export default Register;