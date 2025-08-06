import React from "react";
import { Link} from "react-router-dom";

function Pages(){
    return(
        <div className="text-center">
            <h1>Projects</h1>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8yiAD08nePoxyyzsDzWxg6A14v5ux6r0FNQ&s" alt="javascript"></img>
            <p className="lead">Include your projects here</p>
            <Link to="#">click here to know more</Link>
            <h2>Add Your Projects here</h2>
            <button className="mt-5 text-white text-bg-primary">Add</button>
        </div>
    );
}
export default Pages;
