import React from "react";
import { Link} from "react-router-dom";

function blog(){
    return(
        <div className="text-center">
            <h1>Blogs</h1>
            
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6mo-G9ABRy9tP1hAcdz97qJZPD7sroI2tIQ&s" alt="java"></img>
            <p className="lead">follow for more</p>
            <div className="mb-4">
            <h4>like , share ,and subscribe</h4>
            <Link to="https://www.programiz.com/python-programming/online-compiler/">python compiler</Link>
            </div>
        </div>
    );
}

export default blog;
