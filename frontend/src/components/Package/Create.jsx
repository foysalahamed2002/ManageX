import React, {Fragment, useEffect, useState} from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
//import {BaseURL} from '../../src/helper/config';

function PackageCreate() {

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
    <div>
   <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card mt-1">
                            <div className="card-body">
                                <div className="row">
                                    <h5>Add Package</h5>
                            
                                    <hr className="bg-light"/>

                                    
                                    <div className="col-12 p-2">
                                        <label className="form-label">Company Name <span style={{color: "red"}} title='required'>*</span></label>
                                        <input  className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-3 p-2">
                                        <label className="form-label">Monthly fee <span style={{color: "red"}} title='required'>*</span></label>
                                        <input  className="form-control form-control-sm" type="text"/>
                                    </div>
                                    <div className="col-3 p-2">
                                        <label className="form-label">Member limit <span style={{color: "red"}} title='required'>*</span></label>
                                        <input  className="form-control form-control-sm" type="number"/>
                                    </div>
                                   
                                    <div className="col-3 p-2">
                                        <label className="form-label">Employee limit <span style={{color: "red"}} title='required'>*</span></label>
                                        <input  className="form-control form-control-sm" type="number"/>
                                    </div>

                                    <div className="col-3 p-2">
                                        <label className="form-label">Account limit <span style={{color: "red"}} title='required'>*</span></label>
                                        <input  className="form-control form-control-sm" type="number"/>
                                    </div>

                                    <div className="col-12 p-2">
                                        <label className="form-label">Description</label>
                                        <textarea className="form-control form-control-sm" rows={4}/>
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
                   
                </div>
            </div>
    </div>
  )
}

export default PackageCreate
