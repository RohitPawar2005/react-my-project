import recat from "react";
import { useState } from "react";

const App=()=>{
    const [name,setName]=useState("");
  
    const [password,setPassword]=useState("");   

    let handleSubmit=(e)=>{
        e.preventDefault();
        alert("form submitted")
    } 
   
    return(
        <>
     
        <h1></h1>

        <h1>{name}</h1>
        <form onSubmit={handleSubmit}>


            <div className="gap-20">
           enter your name   <input type="text" placeholder="enter your name"value={name} onChange={(e)=>setName(e.target.value)}/> <br />

            enter you password<input type="text" placeholder="enter your password"value={password} onChange={(e)=>setPassword(e.target.value)}/> <br />

            <button type="sumbit"> SUMBIT </button>
            </div>
        </form> 
            



        </>
    )}
   

export default App;
