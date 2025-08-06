import React from "react";


function login(){
    return(
        <div className="text-center col-md-6 mx-auto p-2">
            <h1>Login</h1>
            <form>
                <input type="text" name="" id=""className="form-control mb-4" placeholder="Username" ></input>
                <input type="email" name="" id="" className="form-control mb-4" placeholder="Email"></input>
                <input type="password" name="" id="" className="form-control mb-4" placeholder="password"></input>
                <button type="submit" className="btn btn-success btn-info  d-block mx-auto fs-5">Login</button> 
            </form>
        </div>
    );
}

export default login;