import axios from 'axios'
const ventaGuardarAPI = axios.create({
    baseURL: 'http://localhost:3001/api/venta'
});

export default ventaGuardarAPI;