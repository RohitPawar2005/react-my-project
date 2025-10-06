import React from "react";


const Child=({title,Price})=>{


//     let {Title, Brand, Price, Des} = Clothes

    //Destructuring
// const Child=()=>{
    return(

        <>
        <h1 className="text-2xl font-bold ">{title}</h1>
        <h1 className="text-xl font-semibold">{Price}</h1>
        {/* <h1>{Brand}</h1> */}
        {/* <h1>{Des}</h1> */}
       
       
        </>
    )
}

export default Child
