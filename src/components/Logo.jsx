import React from "react";
function Logo({width='100px'})     //accepts property as width and returns a div with some styling and renders the logo inside it
{
    return(
        <div style={{width:width}}> 
           <img src="/logo.png" alt="Logo" className="w-full h-auto"/>
        </div>
    )
}
export default Logo;