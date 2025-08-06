import axios from 'axios';
const API = 'http://localhost:8000/api/portfolio';
export const getHoldings = () => axios.get(`${API}/holdings`);