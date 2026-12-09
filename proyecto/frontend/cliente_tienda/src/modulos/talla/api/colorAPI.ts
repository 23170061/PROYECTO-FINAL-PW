import axios from 'axios'
const colorAPI = axios.create({
    baseURL: 'http://localhost:3001/api/colores'
});

export default colorAPI;