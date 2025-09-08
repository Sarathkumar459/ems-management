import axios from "axios";

const Rest_API_BASE_URL='http://localhost:8080/api/employees';

export const listemployees=()=>axios.get(Rest_API_BASE_URL);

export const createemployee=(employee)=>axios.post(Rest_API_BASE_URL,employee);

export const getEmployee=(employeeid)=>axios.get(Rest_API_BASE_URL+'/' +employeeid);

export const updateemployee=(employeeid,employee)=>axios.put(Rest_API_BASE_URL +'/'+employeeid,employee);

export const deleteEmployee=(employeeid)=>axios.delete(Rest_API_BASE_URL+'/'+employeeid);


