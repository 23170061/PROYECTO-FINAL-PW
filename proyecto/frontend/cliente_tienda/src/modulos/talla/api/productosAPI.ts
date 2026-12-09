import axios from 'axios'
const productosAPI = axios.create({
    baseURL: 'http://localhost:3001/api/productos'
});

export default productosAPI;