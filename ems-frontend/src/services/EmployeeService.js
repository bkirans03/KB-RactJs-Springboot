import axios from "axios";

const REST_API_BASE_URL ='http://localhost:8083/getAllEms';

const REST_API_CREATE_BASE_URL ='http://localhost:8083/addEmployee';

export const listEmployees = () => axios.get(REST_API_BASE_URL);

export const createEmployee = (employee) => axios.post(REST_API_CREATE_BASE_URL, employee);

