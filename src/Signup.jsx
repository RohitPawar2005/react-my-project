import recat from "react";
import { useState } from "react";
import "./Signup.css"




const App=()=>{
    const [name,setName]=useState("");
    const [age,setAge]=useState("");
    const [city,setCity]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");   

    let handleSubmit=(e)=>{
        e.preventDefault();
        alert("form submitted")
    } 
   
    return(
        <>
     
          

        <h1>{name}</h1>
        <form onSubmit={handleSubmit}>

            <h1>login end Signup</h1>


            <div className="gap-20"  >
           enter your name   <input type="text" placeholder="enter your name"value={name} onChange={(e)=>setName(e.target.value)}/> <br />


           enter you city <input type="text" placeholder="enter your city"value={city} onChange={(e)=>setCity(e.target.value)}/> <br />
           enter you email <input type="text" placeholder="enter your email"value={email} onChange={(e)=>setEmail(e.target.value)}/><br/>
           
            enter you password<input type="text" placeholder="enter your password"value={password} onChange={(e)=>setPassword(e.target.value)}/> <br />

            <button type="sumbit"> sing up </button>
            </div>
        </form> 
          <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
          <script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.birds.min.js"></script>
          <script src="vanta2bs.js"></script>    



        </>
    )}
   

export default App;
