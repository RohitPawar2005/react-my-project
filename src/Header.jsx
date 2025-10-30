import React from "react";
import "./Header.css";
import pic from "./assets/rohitlogo1.avif"
import { IoSearch } from "react-icons/io5";
import { PiShoppingCartSimpleLight } from "react-icons/pi"
import { CiUser } from "react-icons/ci";
import pic2 from "./assets/rohit0.webp"
import pic4 from "./assets/rohitz.webp"
import pic5 from "./assets/rohitc.webp"
import pic3 from "./assets/rohitx.webp"



function App(){
    return(
        
     <> 
      <div>
      <h1 style={{ textAlign: 'center'  }} className="h-10 bg-red-800">FREE SHIPPING PAN INDIA ORDER NOW!  </h1>
    
    </div>
         
          <header className=" flex w-full h-24  justify-around items-center border- bg-amber-100">
           <nav>
            <ul className="items-center  hidden sm:flex gap-15 ">
                <li>SHOP INDIA</li>
                <li>SHOP INTERNATIONAL</li>

                <li> GIFTING</li>
                <img src={pic} alt="" className="h-[70px] w-[100px] m-0"/>
                <li>OUR STORY</li>
                <li>CRAFTSMANSHIP</li>
                {/* <Layout></Layout> */}
                <nav className="flex gap-5 text-2xl  items-center">
                <IoSearch />
                <PiShoppingCartSimpleLight />
              <Link to="/signup">
              <CiUser className="cursor-pointer text-2xl hover:text-red-600" />
                </Link>

                </nav>
                
            
                <li></li>
               {/* <IoIosSearch /> */}
            </ul >
            
           </nav>
          </header>
        <div>
        
        <img src={pic2} alt="" className="w-full" /> 

 
      <h1 style={{ textAlign: 'center'  }} className=" bg-white h-20 text-4xl text-amber-800  ">CURATED BY POPULAR DEMAND </h1>

      <div className=" w-100 gap-1 flex items-center  bg-white">
        <br />
      <img src={pic3} alt=""  />
      <img src={pic4} alt="" />
      <br />
      <img src={pic5} alt=""/>
      <br />
      <img src={pic3} alt=""/>
      <br />
      </div>
      <br />

    </div>



   
       
   

       
     </>
     
    )
}
export default App




