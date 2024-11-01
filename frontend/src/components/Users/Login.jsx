import React, {Fragment, useRef, useState} from 'react';
import {Link} from "react-router-dom";
import {ErrorToast, IsEmail, IsEmpty} from "../../helper/FormHelper";
// import {LoginRequest} from "../../APIRequest/UsersAPIRequest";
import AuthUser from '../../AuthApi/AuthUser';
import logo from "../../assets/images/defaultLogo.png"


const  Login = () => {
    const {http,setToken} = AuthUser();
    const [email,setEmail] = useState();
    const [password,setPassword] = useState();

    const submitForm = () => {
        if (IsEmail(email)) {
            ErrorToast("Invalid Email Address");
        } else if (IsEmpty(password)) {
            ErrorToast("Password Required");
        } else {
            http.post('/login', { email, password })
                .then((res) => {
                    localStorage.setItem('token', res.data.access_token);
                    http.defaults.headers.common['Authorization'] = `Bearer ${res.data.access_token}`;
                    console.log(res.data);

                    // Redirect to dashboard
                    window.location.href = "/";
                })
                .catch((error) => {
                    ErrorToast("Login failed. Please check your credentials.");
                    console.error("Login error", error);
                });
        }
    }
    //     // debugger;
    //     let email = emailRef.value;
    //     let pass = passRef.value;
    //     // debugger;
    //     if (IsEmail(email)) {
    //         ErrorToast("Invalid Email Address")
    //     } else if (IsEmpty(pass)) {
    //         ErrorToast("Password Required")
    //     } else {
    //       let result= await LoginRequest(email, pass)
    //        if(result) {
    //            window.location.href="/"
    //        }
    //     }
    // }

    return (
        <Fragment>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-7 col-lg-6 center-screen">
                        <div className="card w-65  p-3">
                            <div className="card-body">
                            <img src={logo} className="logo w-20" />
                                <h3>SIGN IN</h3>
                                <br/>
                                <input type="email"
                                 className="form-control" 
                                 placeholder="Enter email"
                                 onChange={e=>setEmail(e.target.value)}
                                 id="email" />
                                {/* <input ref={(input)=>emailRef=input} placeholder="User Email" className="form-control" type="email"/> */}
                                <br/>
                                <input type="password" className="form-control" placeholder="Enter password"
                            onChange={e => setPassword(e.target.value)}
                        id="pwd" />
                                {/* <input ref={(input)=>passRef=input} placeholder="User Password" className="form-control" type="password"/> */}
                                <br/>
                                <button onClick={submitForm} className="btn btn-success w-100 animated ">Next</button>
                                <div className="float-end mt-3">
                                    <span>
                                        <Link className="text-center ms-3 h6" to="/Registration">Sign Up</Link>
                                        <span className="ms-1">|</span>
                                        <Link className="text-center ms-3 h6" to="/SendOTP">Forget Password</Link>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    );
};
export default Login;