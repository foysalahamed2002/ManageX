import React, {Fragment, useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import store from "../../redux/store/store";
import {OnChangeCustomerInput} from "../../redux/state-slice/customer-slice";
import {CreateCustomerRequest, FillCustomerFormRequest} from "../../APIRequest/CustomerAPIRequest";
import {ErrorToast, IsEmail, IsEmpty} from "../../helper/FormHelper";
import {useNavigate} from "react-router-dom";
const CustomerCreateUpdate = () => {

    let FormValue=useSelector((state)=>(state.customer.FormValue));
    let navigate=useNavigate();
    let [ObjectID,SetObjectID]=useState(0);

    useEffect(()=>{
        let params= new URLSearchParams(window.location.search);
        let id=params.get('id');
        if(id!==null){
            SetObjectID(id);
            (async () => {
                await FillCustomerFormRequest(id);
            })();
        }
    },[])



    const SaveChange = async () => {
        if(IsEmpty(FormValue.CustomerName)){
            ErrorToast("Customer Name Required !")
        }
        else if(IsEmpty(FormValue.Phone)){
            ErrorToast("Customer Phone  Number Required !")
        }
        else if(IsEmail(FormValue.Email)){
            ErrorToast("Valid Email Address Required !")
        }
        else {
            if(await CreateCustomerRequest(FormValue,ObjectID)){
                navigate("/CustomerListPage")
            }
        }
    }


    return (
        <Fragment>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-8">
                        <div className="card mt-1">
                            <div className="card-body">
                                <div className="row">
                                    <h5 >Company information</h5>
                                    <hr className="bg-light"/>

                                     <div className="col-4 p-2">
                                        <label className="form-label">Date <span style={{color: "red"}} title='required'>*</span></label>
                                        <input value={FormValue.CustomerName} className="datepicker form-control form-control-sm" type="date"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Company Name <span style={{color: "red"}} title='required'>*</span></label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"CustomerName",Value:e.target.value}))}} value={FormValue.CustomerName} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Mobile No <span style={{color: "red"}} title='required'>*</span></label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Phone",Value:e.target.value}))}} value={FormValue.Phone} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Email <span style={{color: "red"}} title='required'>*</span></label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Email",Value:e.target.value}))}} value={FormValue.Email} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Packege <span style={{color: "red"}} title='required'>*</span></label>
                                        <select className="form-select form-select-sm" id='exampleFormControlSelect1'>
                                           <option selected>Select</option>
                                            <option value="1">Admin</option>
                                         </select>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Share Price <span style={{color: "red"}} title='required'>*</span></label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Email",Value:e.target.value}))}} value={FormValue.Email} className="form-control form-control-sm" type="number"/>
                                    </div>
                                    <div className="col-12 p-2">
                                        <label className="form-label">Address <span style={{color: "red"}} title='required'>*</span></label>
                                        <textarea onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Address",Value:e.target.value}))}} value={FormValue.Address}  className="form-control form-control-sm" rows={4}/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Starting balance</label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"CustomerName",Value:e.target.value}))}} value={FormValue.CustomerName} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Website</label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"CustomerName",Value:e.target.value}))}} value={FormValue.CustomerName} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Trade licence no <span style={{color: "red"}} title='required'>*</span></label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"CustomerName",Value:e.target.value}))}} value={FormValue.CustomerName} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Nid Photo </label>
                                        <input className="form-control form-control-md" type="file"/>
                                    </div>
                                    <div className="col-4 p-2">
                                        <label className="form-label">Nid Photo </label>
                                        <input className="form-control form-control-md" type="file"/>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-4 p-2">
                                        <button onClick={SaveChange} className="btn btn-sm my-3 btn-success">Submit</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-4">
                        <div className="card mt-1">
                            <div className="card-body">
                                <div className="row">
                                    <h5 >Login info</h5>
                                    <hr className="bg-light"/>
                                
                                    <div className="col-6 p-2">
                                        <label className="form-label">Role</label>
                                        <select className="form-select form-select-sm" id='exampleFormControlSelect1'>
                                           <option selected>Select</option>
                                            <option value="1">Admin</option>
                                         </select>
                                      
                                    </div>
                                    <div className="col-6 p-2">
                                        <label className="form-label">Login Name</label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Phone",Value:e.target.value}))}} value={FormValue.name} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-6 p-2">
                                        <label className="form-label">Login Email </label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Email",Value:e.target.value}))}} value={FormValue.Email} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-6 p-2">
                                        <label className="form-label">Login Phone </label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Email",Value:e.target.value}))}} value={FormValue.Email} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-12 p-2">
                                        <label className="form-label">Nid Number</label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Email",Value:e.target.value}))}} value={FormValue.Email} className="form-control form-control-sm" type="text"/>                                     
                                    </div>
                                    <div className="col-6 p-2">
                                        <label className="form-label">Password </label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Email",Value:e.target.value}))}} value={FormValue.Email} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-6 p-2">
                                        <label className="form-label">Confirm Password </label>
                                        <input onChange={(e)=>{store.dispatch(OnChangeCustomerInput({Name:"Email",Value:e.target.value}))}} value={FormValue.Email} className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-6 p-2">
                                        <label className="form-label">Photo </label>
                                        <input  className="form-control form-control-md" type="file"/>
                                    </div>
                                    <div className="col-6 p-2">
                                        <label className="form-label">Nid Photo </label>
                                        <input className="form-control form-control-md" type="file"/>
                                    </div>
                                </div>
                              
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    );
};

export default CustomerCreateUpdate;