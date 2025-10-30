import recat from "react";
import { Route, Routes } from "react-router-dom";
import SHOP_INDIA from "./SHOP_INDIA";
import SHOP_INTERNATIONAL from "./SHOP_INTERNATIONAL";
import GIFTING from "./GIFTING";
import OUR_STORY from "./OUR_STORY";
import CRAFTSMANSHIP from "./CRAFTSMANSHIP";
import Singup from "./Signup";

import Layout from "./Layout";


const App=()=>{
    return(
         <>
       

        <Routes>
        
        <Route path="/" element={<Layout/>}>
            

            <Route> </Route>
     
            <Route path="/SHOP INDIA" element={<SHOP_INDIA/>}/> 
            <Route path="/SHOP INTERNATIONAL" element={<SHOP_INTERNATIONAL/>}/>
            <Route path="/GIFTING" element={<GIFTING/>}/>
            <Route path="/OUR STORY" element={<OUR_STORY/>}/>
            <Route path="/CRAFTSMANSHIP" element={<CRAFTSMANSHIP/>}/> 
            <Route path="signup" element={<Singup />} />
            
           



        </Route>

        
        </Routes>
         

       </>
     

    )
}
export default App;