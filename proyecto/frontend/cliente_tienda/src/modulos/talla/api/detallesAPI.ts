import axios from 'axios'
const detallesAPI = axios.create({
    baseURL: 'http://localhost:3001/api/detalles'
});

export default detallesAPI;