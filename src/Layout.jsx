import React from "react";
import { Link ,Outlet } from "react-router-dom";
import "./Header.css";
import pic from "./assets/rohitlogo1.avif"
import { IoSearch } from "react-icons/io5";
import { PiShoppingCartSimpleLight } from "react-icons/pi"
import { CiUser } from "react-icons/ci";
import Singup from "./Signup";
import pic2 from "./assets/website_banner   new .webp"
import pic7 from "./assets/rrrrrrrrrrrr.webp"
import pic8 from "./assets/yyyyyyyyyyyyy.webp"
import pic9 from "./assets/ttttttttttt.webp"
import pic10 from "./assets/uuuuuuuuuu.webp"
import pic11 from "./assets/sssssssssssss.webp"
import pic12 from "./assets/aaaaaaaaaaaa.webp"
import pic13 from "./assets/hhhhhhhhhhh.webp"
import pic14 from "./assets/fffffffffffff.webp"
import { useNavigate } from "react-router-dom";

import Porops from "./Porops";

function Layout() {

let navigate=useNavigate();

      let gotosinup=()=>{
         
        navigate("/signup")

      }

    return (
        <>
          {/* < Outlet/> */}
         <header>



                  <div>
                  <h1 style={{ textAlign: 'center'  }} className="h-10 bg-red-800">FREE SHIPPING PAN INDIA ORDER NOW!  </h1>
                
                </div>
                     
                      <header className=" flex w-full h-24  justify-around items-center border- bg-amber-100">
                       <nav>
                        <ul className="items-center  hidden sm:flex gap-15 ">
                            <li><Link to="/SHOP INDIA"> SHOP INDIA</Link></li>
                            <li><Link to="/SHOP INTERNATIONAL"> SHOP INTERNATIONAL</Link></li>
            
                            <li> <Link to="/GIFTING"> GIFTING</Link></li>
                            <img src={pic} alt="" className="h-[70px] w-[100px] m-0"/>
                            <li><Link to="/OUR STORY"> OUR STORY</Link></li>
                            <li><Link to="/CRAFTSMANSHIP">CRAFTSMANSHIP</Link></li>
                            {/* <Layout></Layout> */}
                            <nav className="flex gap-5 text-2xl  items-center">
                            <IoSearch />
                            <PiShoppingCartSimpleLight />
                          <CiUser onClick={gotosinup} />


                         
                            </nav>
                            
                        
                            <li></li>
                           {/* <IoIosSearch /> */}
                        </ul >
                        
                       </nav>
                      </header>
                        <   Outlet/>
                    <div>

                      <div className="w-full h-[100%] bg-amber-200 relative" >
                        <div className="w-full h-[100vh]">
                          <img src={pic2} alt="" className="w-full" />                     <div class="swiper-lazy-preloader swiper-lazy-preloader-white"></div>



                         <h1 className="mt-[-50%] ml-[2%] text-6xl text-amber-50 text-shadow-lg">Festive Specials <br />to Timeless Favourites ? </h1>
                         <h1 className="mt-[8%] ml-[2%] text-3xl text-amber-50">FIND SOMETHING TO SWEETEN EVERY MOMENT UNDER ONE <br /> ROOF</h1>

                         <button className=" mt-[-27%]w-42 h-10 bg-amber-300 rounded-md ml-10 mt-4 hover:h-px">Explore More</button>
                        </div>

                      </div>
                    

                </div>
            
                 <div className="mt-[20%]">

                  <h1 style={{ textAlign: 'center'  }} className=" bg-white h-20 text-4xl text-amber-800  ">CURATED BY POPULAR DEMAND </h1>
                  <Porops></Porops>
                 
                 </div>
                <br /><br />
                <div  style={{ textAlign: 'center',margin: 'top' }} className="h-100  bg-sky-200 italic text-5xl font-bold">
                   <h1>Flavours for Every Moment </h1>
                   <div className="flex justify-center gap-22 m-10 h-30">

                   <img src={pic7} alt="" />
                    <img src={pic8} alt="" />
                    <img src={pic9} alt="" />
                    <img src={pic13} alt="" />

                  
                    </div>
                    <div className="flex justify-center gap-22 m-10 h-30">
                    <img src={pic10} alt="" />
                    <img src={pic11} alt="" />
                    <img src={pic12} alt="" />
                    <img src={pic14} alt="" />
                    </div>
                </div>
          

            </header>
          
        
        </>
    );
}
export default Layout;