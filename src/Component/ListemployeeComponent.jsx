import React, { useEffect, useState } from 'react'
import { deleteEmployee, listemployees } from '../Service/EmployeeService'
import { useNavigate } from 'react-router-dom'

const ListemployeeComponent = () => {

    const [employees, setemployees] = useState([])
    const navigator = useNavigate();
    useEffect(() => {
      getallemployee();
    }, []
    )

    function getallemployee(){
        listemployees().then((response) => {
            setemployees(response.data)
        }).catch(error => {
            console.error(error);
        })
    }

    function addnewEmployee() {
        navigator('/add-employee')
    }
    function updatemployee(id) {
        navigator(`/update-employee/${id}`)
    }

    function removeemployee(id){
        console.log(id)
        deleteEmployee(id).then((response)=>{
            getallemployee();
        }).catch((err)=>
        console.log(err))
    }

    return (
        <div className='container'>
            <h2>List of Employee</h2>
            <button type="button" className="btn btn-primary" onClick={addnewEmployee}>Add Employee</button>

            <table className='table table-striped table-bordered'>
                <thead>
                    <tr>
                        <th>Employee Id</th>
                        <th>Employee Firstname</th>
                        <th>Employee Lastname</th>
                        <th>Employee Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        employees.map(employee =>
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstname}</td>
                                <td>{employee.lastname}</td>
                                <td>{employee.email}</td>
                                <td><button className='btn btn-warning' onClick={() => updatemployee(employee.id)}>Update</button>
                                    <button className='btn btn-danger' onClick={() => removeemployee(employee.id)} style={{marginleft:'10px'}}>Delete</button></td>
                                
                            </tr>

                        )
                    }
                </tbody>
            </table>
        </div >
    )

}

export default ListemployeeComponent