import React from "react";
import Child from "./Child"
import img from "./assets/rohitc.webp"
import img2 from "./assets/rohitx.webp"
import img3 from "./assets/rohitz.webp"
import img4 from "./assets/rohita.webp"
import img5 from "./assets/rohitb.webp"
import img6 from "./assets/rohitd.webp"
const App=()=>{

    return(
        <>
        <div  style={{ display: 'flex', gap: '10px' ,items: 'center' }} className=" bg-white  ">
        <div className="gap-1 w-100  ">
       
        <img src={img} alt=""  /> 
        <br />
        <div className="items-center">
         <Child title="MOTICOOR LADDU"  Price=" Form ₹570"  />
         </div>
         </div>
         <div className="  w-100">
            
           
         <img src={img2} alt="" /> <br />
         <Child title="KAJU KATLI"   Price=" Form ₹700" />
         </div>

        <div className="gap-3 w-100">
           
         <img src={img3} alt="" />
         <br />
         <Child title="AJMEERI"  Price=" Form ₹1000"/>
         </div>

        </div>
        <div  style={{ display: 'flex', gap: '10px' ,items: 'center' }} className=" bg-white  "> 
           <div></div>
            <div className="w-100">
            <img src={img4} alt="" />
            <br />
            <Child title="PISTA BURFI"  Price=" Form ₹650"/>
            </div>
            <div className="gap-3 w-100">
            <img src={img5} alt="" />
            <br />
            <Child title="KALAKAND"  Price=" Form ₹500"/>
            </div>
            <div className="gap-3 w-100">
            <img src={img6} alt="" />
            <br />
            <Child title="RASGULLA"  Price=" Form ₹400"/>
            </div>

            </div>
         
         
        

       
        </>
    )
}

export default App
