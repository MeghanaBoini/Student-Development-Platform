import React from "react";
import './footer.css';
import { Link } from "react-router-dom";

function Footer() {
    return(
        <div className="bg-primary p-4">
     
            <ul className="justify-content-center pt-4"  >
            <li className="nav-item">
            <Link className="content" to="#">
                Terms and Conditions
            </Link>
            </li>
           </ul>
           <div className="content1"> 
           {/*nav-link p-4 text-center text-white mt-5 */}
            Contact Us : 9087964433
           </div>
        
        </div>
    )
}

export default Footer