import {BrowserRouter,Routes,Route} from "react-router-dom";

import Home from "./Home";
import Register from "./Register";
import Login from "./Login";
import AdminDashboard from "./AdminDashboard";
import StudentDashboard from "./StudentDashboard";

function App(){

 return(

  <BrowserRouter>

   <Routes>

    <Route path="/" element={<Home/>} />
    <Route path="/register" element={<Register/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/admin" element={<AdminDashboard/>} />
    <Route path="/student" element={<StudentDashboard/>} />

   </Routes>

  </BrowserRouter>

 );

}

export default App;