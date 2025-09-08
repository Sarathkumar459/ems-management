import { useEffect, useState } from "react"
import React from 'react'
import { createemployee, getEmployee, updateemployee } from "../Service/EmployeeService"
import { useNavigate, useParams } from "react-router-dom"

const EmployeeComponent = () => {
    const [firstname, setfirstname] = useState('')
    const [lastname, setlastname] = useState('')
    const [email, setemail] = useState('')

    const { id } = useParams();

    const [errors, setErrors] = useState({
        firstname: '',
        lastname: '',
        email: ''
    })

    const navigator = useNavigate();

    useEffect(()=>{
       if(id){
        getEmployee(id).then((response)=>{
            setfirstname(response.data.firstname);
            setlastname(response.data.lastname);
            setemail(response.data.email)
        }).catch((error)=>{
            console.error(error)
        })
       }
    },{id})




    function saveorupdateemployee(e) {
        e.preventDefault();
        if (validateform()) {
            const employee = { firstname, lastname, email }
            console.log(employee);

            if(id){
                updateemployee(id,employee).then((response)=>{
                    console.log(response);
                    navigator('/employees')
                }).catch((err=>console.error(err)))
            }else{
                createemployee(employee).then((response) => {
                    console.log(response.data)
                    navigator('/employees')
                }).catch((err => console.error(err)))
            }

           
        }

    }

    function validateform() {
        let valid = true;
        const errorscopy = { ...errors }
        if (firstname.trim()) {
            errorscopy.firstname = '';
        }

        else {
            errorscopy.firstname = 'first name is require';
            valid = false;
        }

        if (lastname.trim()) {
            errorscopy.lastname = '';
        }

        else {
            errorscopy.lastname = 'last name is require';
            valid = false;
        }
        if (email.trim()) {
            errorscopy.email = '';
        }

        else {
            errorscopy.email = 'email is require';
            valid = false;
        }
        setErrors(errorscopy);
        return valid;
    }

    function pagetitle() {
        if (id) {
            return <h2 className="text-center">Update Employee</h2>
        } else {
            return <h2 className="text-center">Add Employe</h2>
        }
    }


    return (
        <div>
            <div className="container">
                <br /> <br />
                <div className="row">
                    <div className="card col-md-6 offset-md-3 offset-md-3">
                        {
                            pagetitle()
                        }
                        <div className='card-body'>
                            <form action="">
                                <div className="form-group mb-2">
                                    <label className='form-label'>First name</label>
                                    <input type="text"
                                        placeholder="Enter Employee first name"
                                        name='firstname'
                                        value={firstname}
                                        className="form-control"
                                        onChange={(e) => setfirstname(e.target.value)} />
                                </div>


                                <div className="form-group mb-2">
                                    <label className='form-label'>Last name</label>
                                    <input type="text"
                                        placeholder="Enter Employee Last name"
                                        name='lastname'
                                        value={lastname}
                                        className="form-control"
                                        onChange={(e) => setlastname(e.target.value)} />
                                </div>



                                <div className="form-group mb-2">
                                    <label className='form-label'>Email:</label>
                                    <input type="text"
                                        placeholder="Enter Employee Last name"
                                        name='email'
                                        value={email}
                                        className="form-control"
                                        onChange={(e) => setemail(e.target.value)} />
                                </div>

                                <button className="btn btn-success" onClick={saveorupdateemployee}>Submit</button>
                                <br />
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default EmployeeComponent