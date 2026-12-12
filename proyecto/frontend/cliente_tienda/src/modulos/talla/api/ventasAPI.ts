import axios from 'axios'
const ventasAPI = axios.create({
    baseURL: 'http://localhost:3001/api/ventaSimple'
});

export default ventasAPI;
